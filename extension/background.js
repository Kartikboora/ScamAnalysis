import { analyzeText, analyzeImage } from "./api/api.js"; 

// 1. Clean setup on extension install/update
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.removeAll(() => {
        chrome.contextMenus.create({
            id: "analyzeText",
            title: "Analyze Selected Text",
            contexts: ["selection"]
        });

        chrome.contextMenus.create({
            id: "analyzeImage",
            title: "Analyze Selected Image",
            contexts: ["image"]
        });
    });
});

// Helper: Check for restricted browser pages
function isRestrictedUrl(url) {
    if (!url) return true;
    return (
        url.startsWith("chrome://") ||
        url.startsWith("chrome-extension://") ||
        url.startsWith("edge://") ||
        url.startsWith("https://chrome.google.com/webstore")
    );
}

// Helper: Safely send message to content.js (injecting if missing)
async function sendMessageToTab(tabId, tabUrl, message) {
    if (isRestrictedUrl(tabUrl)) return;

    try {
        await chrome.tabs.sendMessage(tabId, message);
    } catch (err) {
        // If content.js isn't injected yet, dynamically inject it and retry
        await chrome.scripting.executeScript({
            target: { tabId },
            files: ["content.js"]
        });
        await chrome.tabs.sendMessage(tabId, message);
    }
}

// Helper: Convert base64 data URLs to Blob
async function imageToBlob(srcUrl) {
    if (srcUrl.startsWith("data:")) {
        const res = await fetch(srcUrl);
        return await res.blob();
    }
    const response = await fetch(srcUrl);
    return await response.blob();
}

// 2. Context Menu Listener
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (!tab?.id || isRestrictedUrl(tab.url)) return;

    try {
       
        // TEXT ANALYSIS
        if (info.menuItemId === "analyzeText") {
            if (!info.selectionText?.trim()) return;

            await sendMessageToTab(tab.id, tab.url, {
                action: "showLoading",
                type: "text"
            });

            const result = await analyzeText(info.selectionText);

            await sendMessageToTab(tab.id, tab.url, {
                action: "showResult",
                analysis: result,
                input: info.selectionText,
                inputType: "text"
            });
            return;
        }

     
        // IMAGE ANALYSIS
        if (info.menuItemId === "analyzeImage") {
            await sendMessageToTab(tab.id, tab.url, {
                action: "showLoading",
                type: "image"
            });

            const blob = await imageToBlob(info.srcUrl);
            const file = new File([blob], "scamlens_input.png", { type: blob.type || "image/png" });

            const result = await analyzeImage(file);

            await sendMessageToTab(tab.id, tab.url, {
                action: "showResult",
                analysis: result,
                inputType: "image"
            });
            return;
        }
    } catch (e) {
        console.error("ScamLens Background Error:", e);

        await sendMessageToTab(tab.id, tab.url, {
            action: "showError",
            message: e.message || "Failed to process request."
        });
    }
});