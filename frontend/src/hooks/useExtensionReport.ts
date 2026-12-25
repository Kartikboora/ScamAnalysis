// src/hooks/useExtensionReport.ts
import { useState, useEffect } from 'react';

// Define the shape of your expected report data
export interface ScamReport {
    analysis: {
        is_scam: boolean;
        risk_score: number;
        risk_label: string;
        scam_type: string;
        explanation?: string;
        action_advice?: string[];
        psychological_tricks?: string[];
        url_red_flags?: string[];
    };
    inputType: "text" | "image" | "url" | "audio";
    textInput: string | null;
}

export function useExtensionReport() {
    const [report, setReport] = useState<ScamReport | null>(null);

    useEffect(() => {
        const loadReport = () => {
            const rawData = sessionStorage.getItem("scamlens_shared_report");
            if (rawData) {
                try {
                    const parsedData: ScamReport = JSON.parse(rawData);
                    setReport(parsedData);
                    
                    // Optional: Remove it from session storage so it doesn't persist across manual page reloads
                    sessionStorage.removeItem("scamlens_shared_report");
                } catch (error) {
                    console.error("Failed to parse ScamLens report from extension:", error);
                }
            }
        };

        // 1. Check immediately on mount
        loadReport();

        // 2. Listen for the custom event from content.js
        window.addEventListener("scamlens_report_ready", loadReport);

        return () => {
            window.removeEventListener("scamlens_report_ready", loadReport);
        };
    }, []);

    return report;
}