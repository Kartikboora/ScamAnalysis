import { analyzeUrl } from "../api/api.js";

const loading = document.getElementById("loading");
const result = document.getElementById("result");

const website = document.getElementById("website");

const riskLabel = document.getElementById("riskLabel");
const riskScore = document.getElementById("riskScore");
const recommendation = document.getElementById("recommendation");

const reportBtn = document.getElementById("reportBtn");

(async () => {

    // ==========================
    // CHECK FOR RIGHT CLICK RESULT
    // ==========================

    const cached = await chrome.storage.local.get([
        "latestResult",
        "latestType",
        "latestInput"
    ]);

    if (cached.latestResult) {

        const analysis = cached.latestResult;

        loading.classList.add("hidden");
        result.classList.remove("hidden");

        if (cached.latestType === "text") {

            website.innerText =
                "Selected Text\n\n" +
                cached.latestInput.substring(0, 60);

        }

        else if (cached.latestType === "image") {

            website.innerText = "Selected Image";

        }

        riskLabel.innerText = analysis.risk_label;

        riskScore.innerText =
            Math.round(analysis.risk_score * 100) + "%";

        recommendation.innerText =
            analysis.action_advice?.[0] ||
            "Proceed carefully.";

        if (analysis.risk_label === "High Risk")
            riskLabel.className = "high";

        else if (analysis.risk_label === "Medium Risk")
            riskLabel.className = "medium";

        else
            riskLabel.className = "safe";

        reportBtn.onclick = () => {

            chrome.tabs.create({

                url:
                    "https://YOUR_WEBSITE_URL"

            });

        };

        await chrome.storage.local.remove([
            "latestResult",
            "latestType",
            "latestInput"
        ]);

        return;

    }

    // ==========================
    // CURRENT WEBSITE
    // ==========================

    const tabs = await chrome.tabs.query({

        active: true,

        currentWindow: true

    });

    const currentTab = tabs[0];

    const currentUrl = currentTab.url;

    website.innerText = new URL(currentUrl).hostname;

    try {

        const analysis = await analyzeUrl(currentUrl);

        loading.classList.add("hidden");

        result.classList.remove("hidden");

        riskLabel.innerText = analysis.risk_label;

        riskScore.innerText =
            Math.round(analysis.risk_score * 100) + "%";

        recommendation.innerText =
            analysis.action_advice?.[0] ||
            "Proceed carefully.";

        if (analysis.risk_label === "High Risk")
            riskLabel.className = "high";

        else if (analysis.risk_label === "Medium Risk")
            riskLabel.className = "medium";

        else
            riskLabel.className = "safe";

        reportBtn.onclick = () => {

            chrome.tabs.create({

                url:
                    "https://YOUR_WEBSITE_URL"

            });

        };

    }

    catch (e) {

        loading.innerText = "Unable to analyze.";

        console.error(e);

    }

})();