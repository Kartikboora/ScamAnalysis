import { useState } from "react";
import { analyzeAudioAPI } from "@/lib/api"; // ✅ FIXED IMPORT
import LanguageDropdown from "./LanguageDropdown";

interface AudioInputProps {
  onResult: (data: any) => void;
  onError: () => void;
}

const AudioInput = ({ onResult, onError }: AudioInputProps) => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!audioFile) return;

    try {
      setLoading(true);
      const result = await analyzeAudioAPI(audioFile, language);
      onResult(result);
    } catch (error) {
      onError();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Audio Upload */}
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
        className="w-full p-2 border rounded-md bg-card"
      />

      {/* Language Selection (manual) */}
      <LanguageDropdown
        text="" // ✅ REQUIRED prop (no auto-detect for audio)
        onLanguageChange={setLanguage}
      />

      {/* Submit */}
      <button
        onClick={handleAnalyze}
        disabled={!audioFile || loading}
        className="w-full bg-primary text-white py-2 rounded-md"
      >
        {loading ? "Analyzing Audio..." : "Analyze Audio"}
      </button>
    </div>
  );
};

export default AudioInput;
