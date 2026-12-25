const API_BASE_URL = "https://scam-lens.mehak039btit23.workers.dev";
const REQUEST_TIMEOUT_MS = 30000; // 30-second timeout for AI inference calls

/**
 * Helper to handle fetch responses and parse errors safely
 */
async function handleResponse(response) {
    if (!response.ok) {
        let errorMessage = `HTTP Error ${response.status}`;
        try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorData.details || errorMessage;
        } catch {
            const textError = await response.text();
            if (textError) {
                // Truncate long HTML error pages (e.g., 502/504 Cloudflare pages)
                errorMessage = textError.length > 150 ? textError.slice(0, 150) + "..." : textError;
            }
        }
        throw new Error(errorMessage);
    }

    try {
        return await response.json();
    } catch {
        throw new Error("Received malformed JSON response from the server.");
    }
}

/**
 * Helper to create a fetch request with an AbortController timeout
 */
async function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });
        return await handleResponse(response);
    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error("Request timed out. The server took too long to respond.");
        }
        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
}

// -----------------------------
// Analyze URL
// -----------------------------
export async function analyzeUrl(url, language = "eng_Latn") {
    if (!url || typeof url !== "string") {
        throw new Error("A valid URL string is required.");
    }

    return await fetchWithTimeout(`${API_BASE_URL}/analyze-url`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            url: url.trim(),
            language
        })
    });
}

// -----------------------------
// Analyze Text
// -----------------------------
export async function analyzeText(text, language = "eng_Latn") {
    if (!text || typeof text !== "string") {
        throw new Error("Text content is required.");
    }

    return await fetchWithTimeout(`${API_BASE_URL}/analyze-text`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: text.trim(),
            language
        })
    });
}

// -----------------------------
// Analyze Image
// -----------------------------
export async function analyzeImage(file, language = "eng_Latn") {
    if (!file) {
        throw new Error("An image file is required.");
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("language", language);

    return await fetchWithTimeout(`${API_BASE_URL}/analyze-image`, {
        method: "POST",
        body: formData
    });
}

// -----------------------------
// Analyze Audio
// -----------------------------
export async function analyzeAudio(file, language = "eng_Latn") {
    if (!file) {
        throw new Error("An audio file is required.");
    }

    const formData = new FormData();
    formData.append("audio", file);
    formData.append("language", language);

    return await fetchWithTimeout(`${API_BASE_URL}/analyze-audio`, {
        method: "POST",
        body: formData
    });
}