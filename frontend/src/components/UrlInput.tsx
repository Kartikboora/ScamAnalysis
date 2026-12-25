// import { useState } from "react";
// import LanguageSelect from "./LanguageSelect";
// import { analyzeUrlAPI } from "@/lib/api";

// interface Props {
//   onResult: (data: any) => void;
//   onError: () => void;
// }

// const UrlInput = ({ onResult, onError }: Props) => {
//   const [url, setUrl] = useState("");
//   const [language, setLanguage] = useState("en");
//   const [loading, setLoading] = useState(false);

//   const handleAnalyze = async () => {
//     if (!url.trim()) return;

//     try {
//       setLoading(true);
//       const result = await analyzeUrlAPI({
//         url,
//         language,
//       });
//       onResult(result);
//     } catch {
//       onError();
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <input
//         type="text"
//         placeholder="Paste suspicious URL"
//         className="w-full p-3 border rounded-md"
//         value={url}
//         onChange={(e) => setUrl(e.target.value)}
//       />

//       <LanguageSelect value={language} onChange={setLanguage} />

//       <button
//         onClick={handleAnalyze}
//         disabled={loading}
//         className="w-full bg-primary text-white py-2 rounded-md"
//       >
//         {loading ? "Analyzing..." : "Analyze URL"}
//       </button>
//     </div>
//   );
// };

// export default UrlInput;



import { useState } from "react";
import LanguageSelect from "./LanguageSelect";
import { analyzeUrlAPI } from "@/lib/api";

interface Props {
  onResult: (data: any) => void;
  onError: () => void;
}

const UrlInput = ({ onResult, onError }: Props) => {
  const [url, setUrl] = useState("");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!url.trim()) return;

    try {
      setLoading(true);
      const result = await analyzeUrlAPI({
        url,
        language,
      });
      onResult(result);
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* URL Input */}
      <input
        type="text"
        placeholder="Paste suspicious URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="
          w-full p-3 rounded-md border
          bg-background text-foreground
          dark:bg-muted dark:border-border
          focus:outline-none focus:ring-2 focus:ring-primary
        "
      />

      {/* Language Selector */}
      <LanguageSelect value={language} onChange={setLanguage} />

      {/* Submit Button */}
      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full bg-primary text-white py-2 rounded-md disabled:opacity-60"
      >
        {loading ? "Analyzing..." : "Analyze URL"}
      </button>
    </div>
  );
};

export default UrlInput;
