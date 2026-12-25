// const BASE_URL =
//   "https://scamlens-api.laavanya036btit23.workers.dev";

// /* ---------- TYPES ---------- */
// export interface AnalysisResponse {
//   input_type: "text" | "url" | "image" | "audio";
//   is_scam: boolean;
//   risk_score: number;
//   risk_label: string;
//   scam_type: string;
//   psychological_tricks: string[];
//   url_red_flags?: string[];
//   explanation: string;
//   action_advice: string[];
//   language: string;
// }

// /* ---------- TEXT ---------- */
// export async function analyzeTextAPI(payload: {
//   text: string;
//   language: string;
// }): Promise<AnalysisResponse> {
//   const res = await fetch(`${BASE_URL}/analyze-text`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });

//   if (!res.ok) throw new Error("Text analysis failed");
//   return res.json();
// }

// /* ---------- URL ---------- */
// export async function analyzeUrlAPI(
//   payload: { url: string; language: string }
// ) {
//   const response = await fetch(`${BASE_URL}/analyze-url`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       url: payload.url,   // ✅ map correctly
//       language: payload.language,
//     }),
//   });

//   if (!response.ok) {
//     throw new Error("URL analysis failed");
//   }

//   return response.json();
// }


// /* ---------- IMAGE ---------- */
// export async function analyzeImageAPI(
//   file: File,
//   language: string
// ): Promise<AnalysisResponse> {
//   const formData = new FormData();
//   formData.append("image", file);
//   formData.append("language", language);

//   const res = await fetch(`${BASE_URL}/analyze-image`, {
//     method: "POST",
//     body: formData,
//   });

//   if (!res.ok) throw new Error("Image analysis failed");
//   return res.json();
// }

// /* ---------- AUDIO ---------- */
// export async function analyzeAudioAPI(
//   file: File,
//   language: string
// ): Promise<AnalysisResponse> {
//   const formData = new FormData();
//   formData.append("audio", file);
//   formData.append("language", language);

//   const res = await fetch(`${BASE_URL}/analyze-audio`, {
//     method: "POST",
//     body: formData,
//   });

//   if (!res.ok) throw new Error("Audio analysis failed");
//   return res.json();
// }

import { mapToCloudflareLang } from "./languageMap";

const BASE_URL = "https://scam-lens.mehak039btit23.workers.dev";
const BASE_URL_2 = "https://scam-lens.mehak039btit23.workers.dev";

/* ---------- TYPES ---------- */
export interface AnalysisResponse {
  input_type: "text" | "url" | "image" | "audio";
  is_scam: boolean;
  risk_score: number;
  risk_label: string;
  scam_type: string;
  psychological_tricks: string[];
  url_red_flags?: string[];
  explanation: string;
  action_advice: string[];
  language: string;
}

/* ---------- HELPER ---------- */
async function handleResponse(res: Response): Promise<AnalysisResponse> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API request failed");
  }

  const data = await res.json();

  // ✅ Always return a NEW object (forces React re-render)
  return { ...data };
}

/* ---------- TEXT ---------- */
export async function analyzeTextAPI(payload: {
  text: string;
  language: string;
}): Promise<AnalysisResponse> {
  const cfLanguage = mapToCloudflareLang(payload.language);

  const res = await fetch(`${BASE_URL}/analyze-text`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: payload.text,
      language: cfLanguage, // ✅ mapped language
    }),
  });

  return handleResponse(res);
}

/* ---------- URL ---------- */
export async function analyzeUrlAPI(payload: {
  url: string;
  language: string;
}): Promise<AnalysisResponse> {
  const cfLanguage = mapToCloudflareLang(payload.language);

  const res = await fetch(`${BASE_URL}/analyze-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: payload.url,
      language: cfLanguage, // ✅ mapped language
    }),
  });

  return handleResponse(res);
}

/* ---------- IMAGE ---------- */
export async function analyzeImageAPI(
  file: File,
  language: string
): Promise<AnalysisResponse> {
  const cfLanguage = mapToCloudflareLang(language);

  const formData = new FormData();
  formData.append("image", file);
  formData.append("language", cfLanguage); // ✅ mapped language

  const res = await fetch(`${BASE_URL_2}/analyze-image`, {
    method: "POST",
    body: formData,
  });

  return handleResponse(res);
}

/* ---------- AUDIO ---------- */
export async function analyzeAudioAPI(
  file: File,
  language: string
): Promise<AnalysisResponse> {
  const cfLanguage = mapToCloudflareLang(language);

  const formData = new FormData();
  formData.append("audio", file);
  formData.append("language", cfLanguage); // ✅ mapped language

  const res = await fetch(`${BASE_URL_2}/analyze-audio`, {
    method: "POST",
    body: formData,
  });

  return handleResponse(res);
}
