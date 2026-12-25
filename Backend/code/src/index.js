/* ============================================================
   ENVIRONMENT
   ============================================================ */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

/* ============================================================
   UTILITIES
   ============================================================ */

function arrayBufferToBase64(buffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.slice(i, i + chunkSize));
  }
  return btoa(binary);
}

function clampRisk(v) {
  const n = Number(v);
  if (Number.isNaN(n)) return 0.5;
  return Math.min(Math.max(n, 0), 1);
}

function detectUrlRedFlags(url) {
  const flags = [];
  const normalized = url.trim();

  if (!/^https?:\/\//i.test(normalized)) {
    flags.push("URL does not start with http:// or https://");
  }
  if (/https?:\/\/\d{1,3}(?:\.\d{1,3}){3}/i.test(normalized)) {
    flags.push("Uses a raw IP address instead of a domain name");
  }
  if (normalized.includes("@")) {
    flags.push("Contains an @ symbol, which can hide the real destination");
  }
  if (/xn--/i.test(normalized)) {
    flags.push("Uses punycode, which can mask a lookalike domain");
  }
  if (normalized.length > 80) {
    flags.push("The URL is unusually long");
  }
  return flags;
}

// 🛡️ NEW: Bulletproof JSON Extractor for LLM Outputs
function extractJSON(responseText) {
  if (typeof responseText === "object") return responseText;
  
  const str = String(responseText);
  const start = str.indexOf('{');
  const end = str.lastIndexOf('}');
  
  if (start === -1 || end === -1) {
    throw new Error("No JSON object found in LLM response.");
  }
  
  try {
    return JSON.parse(str.substring(start, end + 1));
  } catch (err) {
    throw new Error("Failed to parse extracted JSON.");
  }
}

/* ============================================================
   AUDIO ANALYSIS
   ============================================================ */

async function handleAudioAnalysis(request, env) {
  const form = await request.formData();
  const audioFile = form.get("audio");
  const userLang = form.get("language");
  const outputLang = userLang || "eng_Latn";

  if (!audioFile) {
    return new Response(JSON.stringify({ error: "Audio file is required" }), { status: 400, headers: CORS_HEADERS });
  }

  const audioBase64 = arrayBufferToBase64(await audioFile.arrayBuffer());

  const whisper = await env.AI.run("@cf/openai/whisper-large-v3-turbo", {
    audio: audioBase64,
    task: "transcribe",
    vad_filter: true,
  });

  const transcript = whisper?.text?.trim();

  if (!transcript) {
    return new Response(JSON.stringify({ error: "No speech detected" }), { status: 400, headers: CORS_HEADERS });
  }

  let text_en = transcript;

  try {
    const t = await env.AI.run("@cf/ai4bharat/indictrans2-en-indic-1B", { text: transcript });
    text_en = t?.translations?.[0] || text_en;
  } catch { }

  const llama = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fp8", {
    messages: [
      {
        role: "user",
        content: `Analyze this text for scams. TEXT: ${text_en}\n\nReturn ONLY a valid JSON object matching exactly this structure, no explanations:\n{ "is_scam": false, "scam_type": "None", "psychological_tricks": [], "linguistic_risk": 0.0, "psychological_risk": 0.0, "contextual_risk": 0.0, "technical_risk": 0.0, "url_red_flags": [], "explanation_en": "", "action_advice": [] }`
      },
    ],
    temperature: 0,
  });

  const analysis = extractJSON(llama.response);

  const riskScore = clampRisk(
    0.3 * clampRisk(analysis.linguistic_risk) +
    0.3 * clampRisk(analysis.psychological_risk) +
    0.2 * clampRisk(analysis.contextual_risk)
  );

  const riskLabel = riskScore >= 0.6 ? "High Risk" : riskScore >= 0.45 ? "Medium Risk" : "Low Risk";
  let explanation = analysis.explanation_en || "";
  let actionAdvice = Array.isArray(analysis.action_advice) ? analysis.action_advice.join("\n") : "";

  if (outputLang !== "eng_Latn") {
    try {
      const e = await env.AI.run("@cf/ai4bharat/indictrans2-en-indic-1B", { text: explanation, target_language: outputLang });
      explanation = e?.translations?.[0] || explanation;

      const a = await env.AI.run("@cf/ai4bharat/indictrans2-en-indic-1B", { text: actionAdvice, target_language: outputLang });
      actionAdvice = a?.translations?.[0] || actionAdvice;
    } catch { }
  }

  return new Response(JSON.stringify({
    input_type: "audio",
    is_scam: riskScore >= 0.6,
    risk_score: Number(riskScore.toFixed(2)),
    risk_label: riskLabel,
    scam_type: analysis.scam_type || "Unknown",
    psychological_tricks: analysis.psychological_tricks || [],
    explanation,
    action_advice: actionAdvice.split("\n").filter(Boolean),
    language: outputLang,
  }), { headers: { "Content-Type": "application/json", ...CORS_HEADERS } });
}

/* ============================================================
   IMAGE / TEXT ANALYSIS
   ============================================================ */

async function handleImageOrTextAnalysis(body, env) {
  const userLang = body.language || "eng_Latn";
  let extractedText = "";
  let inputType = "text";
  const urlRedFlags = typeof body.url === "string" ? detectUrlRedFlags(body.url) : [];

  if (Array.isArray(body.image_bytes)) {
    inputType = "image";
    const ocr = await env.AI.run("@cf/meta/llama-3.2-11b-vision-instruct", {
      image: body.image_bytes,
      prompt: "Carefully transcribe all visible text in this image.",
      max_tokens: 512,
    });

    extractedText = (ocr?.description || ocr?.response || ocr?.output_text || "").trim();

    if (extractedText.length < 5) {
      return new Response(JSON.stringify({ error: "No readable text found in image" }), { status: 400, headers: CORS_HEADERS });
    }
  } else if (typeof body.url === "string") {
    inputType = "url";
    extractedText = body.url.trim();
  } else if (typeof body.text === "string") {
    inputType = "text";
    extractedText = body.text.trim();
  }

  if (!extractedText) {
    return new Response(JSON.stringify({ error: "Text, URL, or image content is required" }), { status: 400, headers: CORS_HEADERS });
  }

  let textEn = extractedText;
  if (userLang !== "eng_Latn") {
    try {
      const t = await env.AI.run("@cf/ai4bharat/indictrans2-en-indic-1B", { text: extractedText, target_language: "eng_Latn" });
      textEn = t?.translations?.[0] || extractedText;
    } catch { }
  }

  let llama;
  try {
    llama = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
      messages: [
        { role: "system", content: "You are ScamLens AI. Reply ONLY with one valid JSON object. Never explain. Never use markdown." },
        { role: "user", content: `Input Type: ${inputType}\nContent:\n${textEn}\n\nAnalyze for scams. Return exactly this JSON structure with numeric risks (0.0 to 1.0):\n{ "is_scam": false, "scam_type": "", "psychological_tricks": [], "linguistic_risk": 0.0, "psychological_risk": 0.0, "contextual_risk": 0.0, "technical_risk": 0.0, "url_red_flags": [], "explanation_en": "", "action_advice": [] }` }
      ],
      temperature: 0
    });
  } catch (e) {
    throw new Error("Analysis model failed to respond."); // Triggers 502 logic
  }

  const analysis = extractJSON(llama.response);

  // High-confidence scam overrides
  const lowerText = textEn.toLowerCase();
  if (lowerText.includes("digital arrest") || lowerText.includes("cbi officer") || lowerText.includes("income tax raid") || lowerText.includes("aadhaar blocked") || lowerText.includes("account frozen") || lowerText.includes("kyc update")) {
    analysis.is_scam = true;
    analysis.scam_type = "Government Impersonation Scam";
    analysis.linguistic_risk = 1;
    analysis.psychological_risk = 1;
    analysis.contextual_risk = 1;
    analysis.technical_risk = 1;
    analysis.psychological_tricks = ["Fear", "Urgency", "Authority Impersonation"];
    analysis.action_advice = ["Do not respond.", "Do not transfer money.", "Report to cybercrime.gov.in.", "Call 1930 if you shared money."];
  }

  const riskScore = (0.35 * analysis.linguistic_risk) + (0.3 * analysis.psychological_risk) + (0.2 * analysis.contextual_risk) + (0.15 * analysis.technical_risk);
  const riskLabel = riskScore >= 0.6 ? "High Risk" : riskScore >= 0.3 ? "Medium Risk" : "Low Risk";

  let explanation = analysis.explanation_en;
  let advice = analysis.action_advice;

  if (userLang !== "eng_Latn") {
    try {
      const e = await env.AI.run("@cf/ai4bharat/indictrans2-en-indic-1B", { text: explanation, target_language: userLang });
      const a = await env.AI.run("@cf/ai4bharat/indictrans2-en-indic-1B", { text: advice.join(". "), target_language: userLang });
      explanation = e?.translations?.[0] || explanation;
      advice = a?.translations?.[0]?.split(". ") || advice;
    } catch { }
  }

  return new Response(JSON.stringify({
    input_type: inputType,
    is_scam: analysis.is_scam,
    risk_score: Number(riskScore.toFixed(2)),
    risk_label: riskLabel,
    scam_type: analysis.scam_type,
    psychological_tricks: analysis.psychological_tricks,
    url_red_flags: inputType === "url" ? [...new Set([...(analysis.url_red_flags || []), ...urlRedFlags])] : analysis.url_red_flags || [],
    explanation,
    action_advice: advice,
    language: userLang,
  }), { headers: { "Content-Type": "application/json", ...CORS_HEADERS } });
}

/* ============================================================
   FETCH HANDLER
   ============================================================ */

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const contentType = request.headers.get("content-type") || "";

    try {
      if (request.method === "GET" && url.pathname === "/") {
        return new Response(JSON.stringify({ status: "ok", service: "ScamLens API" }), { headers: { "Content-Type": "application/json", ...CORS_HEADERS } });
      }

      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method Not Allowed" }), { status: 405, headers: CORS_HEADERS });
      }

      if (url.pathname === "/analyze-audio") {
        return await handleAudioAnalysis(request, env);
      }

      if (url.pathname === "/analyze-image" || url.pathname === "/analyze-text" || url.pathname === "/analyze-url") {
        if (contentType.includes("application/json")) {
          return await handleImageOrTextAnalysis(await request.json(), env);
        }

        if (contentType.includes("multipart/form-data")) {
          const formData = await request.formData();
          const file = formData.get("image");
          const language = String(formData.get("language") || "eng_Latn");

          if (!file) throw new Error("Image file required");

          const buffer = await file.arrayBuffer();
          return await handleImageOrTextAnalysis({
            image_bytes: [...new Uint8Array(buffer)], // 🛡️ NEW: Optimizes memory usage compared to Array.from()
            language,
          }, env);
        }
      }

      return new Response(JSON.stringify({ error: "Endpoint not found" }), { status: 404, headers: CORS_HEADERS });
      
    } catch (err) {
      console.error("Worker Error:", err);
      
      // Determine if it's a client error (400) or an upstream AI error (502)
      const statusCode = err.message.includes("found in LLM response") || err.message.includes("model failed") ? 502 : 500;
      
      return new Response(JSON.stringify({ error: "Server Error", details: err.message }), { status: statusCode, headers: CORS_HEADERS });
    }
  },
};