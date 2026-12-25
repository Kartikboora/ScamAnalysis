// Automatically inject the report into memory (supports both local and production)
if (
    window.location.hostname === "localhost" || 
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname === "scam-lens-bharat.vercel.app"
) {
    chrome.storage.local.get("latestScamReport", (result) => {
        if (result.latestScamReport) {
            window.sessionStorage.setItem("scamlens_shared_report", JSON.stringify(result.latestScamReport));
            window.dispatchEvent(new Event("scamlens_report_ready"));
            chrome.storage.local.remove("latestScamReport");
        }
    });
}
// Automatically inject the report into your Vercel app's memory
if (window.location.hostname === "scam-lens-bharat.vercel.app") {
    chrome.storage.local.get("latestScamReport", (result) => {
        if (result.latestScamReport) {
            // Write it to the website's sessionStorage
            window.sessionStorage.setItem("scamlens_shared_report", JSON.stringify(result.latestScamReport));
            
            // Dispatch a custom event in case your web app is a SPA (React/Next.js)
            window.dispatchEvent(new Event("scamlens_report_ready"));
            
            // Optional: Clear it from Chrome storage so it doesn't stay there forever
            chrome.storage.local.remove("latestScamReport");
        }
    });
}
// function to prevent XSS (Cross-Site Scripting) attacks from AI hallucinations
function escapeHTML(str) {
    if (!str) return "";
    return String(str).replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

chrome.runtime.onMessage.addListener((request) => {
    switch (request.action) {
        case "showLoading":
            showLoading(request.type);
            break;
        case "showResult":
            showResult(request);
            break;
        case "showError":
            showError(request.message);
            break;
    }
});

function removePopup() {
    const old = document.getElementById("scamlens-popup");
    if (old) old.remove();
}

function autoClose(card) {
    setTimeout(() => {
        // Only attempt to remove if the card still exists in the DOM
        if (card && document.body.contains(card)) {
            card.remove();
        }
    }, 15000);
}

function showLoading(type) {
    removePopup();
    
    const card = document.createElement("div");
    card.id = "scamlens-popup";
    
    card.innerHTML = `
        <div class="sl-header" style="background:#2563eb;">
            🛡 ScamLens Bharat
        </div>
        <div class="sl-body">
            <div class="sl-spinner"></div>
            <h2 style="color:black; margin-top:0; text-align:center;">
                ${type === "text" ? "Analyzing Selected Text..." : "Analyzing Image..."}
            </h2>
            <p style="text-align:center; color:#666;">
                Running AI scam detection...
            </p>
        </div>
    `;
    
    document.body.appendChild(card);
}

function showResult(request) {
    removePopup();
    
    const analysis = request.analysis;
    const score = Math.round((analysis.risk_score || 0) * 100);
    
    let color = "#2e7d32"; // Low Risk
    if (analysis.risk_label === "Medium Risk") color = "#f9a825";
    if (analysis.risk_label === "High Risk") color = "#d32f2f";

    const card = document.createElement("div");
    card.id = "scamlens-popup";
    
    // Notice the escapeHTML() wrapper around all dynamic text
    card.innerHTML = `
        <div class="sl-header" style="background:${color};">
            🛡 ScamLens Bharat
        </div>
        <div class="sl-body">
            <h2 style="color:${color}; margin-top:0; margin-bottom:15px; text-align:center;">
                ${escapeHTML(analysis.risk_label)}
            </h2>
            <div class="risk-bar">
                <div class="risk-fill" style="width:${score}%; background:${color};"></div>
            </div>
            <p class="risk-score" style="color:${color};">${score}%</p>
            
            <div class="section">
                <strong>Scam Type</strong>
                <p>${escapeHTML(analysis.scam_type || "Unknown")}</p>
            </div>
            <div class="section">
                <strong>Recommendation</strong>
                <p>${escapeHTML(analysis.action_advice?.[0] || "Proceed Carefully.")}</p>
            </div>
            
            <div class="button-row">
                <button id="reportBtn" class="primary-btn">Full Report</button>
                <button id="closeBtn" class="secondary-btn">Close</button>
            </div>
        </div>
    `;

    document.body.appendChild(card);

    document.getElementById("closeBtn").onclick = () => card.remove();
    document.getElementById("reportBtn").onclick = () => {
        // Save the analysis (and the input text if available) before opening the tab
        const reportData = {
            analysis: request.analysis,
            inputType: request.inputType,
            textInput: request.input || null
        };

        chrome.storage.local.set({ latestScamReport: reportData }, () => {
            // Redirect to a specific route if you have one, or just the main URL
            window.open("https://scam-lens-bharat.vercel.app");
        });
    };

    autoClose(card);
}

function showError(message) {
    removePopup();
    
    const card = document.createElement("div");
    card.id = "scamlens-popup";
    
    card.innerHTML = `
        <div class="sl-header" style="background:#d32f2f;">
            🛡 ScamLens Bharat
        </div>
        <div class="sl-body">
            <h2 style="color:#d32f2f; margin-top:0;">❌ Error</h2>
            <p style="margin-bottom:20px;">${escapeHTML(message)}</p>
            <button id="closeBtn" class="secondary-btn" style="width:100%;">Close</button>
        </div>
    `;

    document.body.appendChild(card);
    
    document.getElementById("closeBtn").onclick = () => card.remove();
}

console.log("✅ ScamLens content script loaded");