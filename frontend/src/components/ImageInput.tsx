import { useState } from "react";
import LanguageSelect from "./LanguageSelect";
import { analyzeImageAPI } from "@/lib/api";

interface Props {
  onResult: (data: any) => void;
  onError: () => void;
}

const ImageInput = ({ onResult, onError }: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!file) return;

    try {
      setLoading(true);
      const result = await analyzeImageAPI(file, language);
      onResult(result);
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <LanguageSelect value={language} onChange={setLanguage} />

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full bg-primary text-white py-2 rounded-md"
      >
        {loading ? "Analyzing..." : "Analyze Image"}
      </button>
    </div>
  );
};

export default ImageInput;
