// import { useState, useEffect } from "react";
// import { MessageSquare, Search, Loader2 } from "lucide-react";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import LanguageDropdown from "./LanguageDropdown";

// interface MessageInputProps {
//   value: string;
//   onChange: (value: string) => void;
//   onAnalyze: () => void;
//   isAnalyzing: boolean;
// }

// const MAX_CHARACTERS = 2000;

// const MessageInput = ({ value, onChange, onAnalyze, isAnalyzing }: MessageInputProps) => {
//   const [charCount, setCharCount] = useState(0);

//   useEffect(() => {
//     setCharCount(value.length);
//   }, [value]);

//   const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const newValue = e.target.value;
//     if (newValue.length <= MAX_CHARACTERS) {
//       onChange(newValue);
//     }
//   };

//   const isOverLimit = charCount > MAX_CHARACTERS;
//   const isEmpty = value.trim().length === 0;

//   return (
//     <section className="py-8 px-4">
//       <div className="container max-w-4xl mx-auto">
//         <div className="flex items-center gap-2 mb-4">
//           {/* <MessageSquare className="w-5 h-5 text-accent" /> */}
//           <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
//             Paste Suspicious Message
//           </h2>
//         </div>

//         <div className="relative">
//           <Textarea
//             value={value}
//             onChange={handleChange}
//             placeholder="Paste SMS, WhatsApp message, email text, or suspicious content here…"
//             className="min-h-[200px] text-base leading-relaxed resize-none bg-card border-border/50 focus:border-accent focus:ring-accent/20 transition-all duration-300 pr-4"
//             disabled={isAnalyzing}
//           />

//           {/* Scanning animation overlay when analyzing */}
//           {isAnalyzing && (
//             <div className="absolute inset-0 bg-card/50 rounded-lg overflow-hidden pointer-events-none">
//               <div className="absolute inset-x-0 h-1 bg-accent/30 animate-scan-line" />
//             </div>
//           )}

//         {/* Character counter */}
//           <div className="absolute bottom-3 right-3 flex items-center gap-2">
//             <span className={`text-sm ${isOverLimit ? 'text-destructive' : 'text-muted-foreground'}`}>
//               {charCount.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()}
//             </span>
//           </div>
//         </div>

//         {/* Language Detection Dropdown */}
//         <div className="mt-4">
//           <LanguageDropdown text={value} />
//         </div>

//         {/* Analyze Button */}
//         <div className="mt-6 flex justify-center">
//           <Button
//             onClick={onAnalyze}
//             disabled={isEmpty || isOverLimit || isAnalyzing}
//             size="lg"
//             className="w-full sm:w-auto px-12 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
//           >
//             {isAnalyzing ? (
//               <div className="flex items-center gap-3">
//                 <Loader2 className="w-5 h-5 animate-spin" />
//                 <span>Analyzing message for scam patterns…</span>
//               </div>
//             ) : (
//               <div className="flex items-center gap-3">
//                 <Search className="w-5 h-5" />
//                 <span>Analyze Message</span>
//               </div>
//             )}
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MessageInput;

import { useState } from "react";
import { analyzeTextAPI } from "@/lib/api";
import LanguageDropdown from "./LanguageDropdown";

interface MessageInputProps {
  onResult: (data: any) => void;
  onError: () => void;
}

const MessageInput = ({ onResult, onError }: MessageInputProps) => {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);

      const result = await analyzeTextAPI({
        text,
        language,
      });
      onResult(result);
    } catch (err) {
      onError();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        className="w-full min-h-[120px] p-3 rounded-md border bg-card"
        placeholder="Paste the message here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Language auto-detect + override */}
      <LanguageDropdown
        text={text}
        onLanguageChange={(lang) => setLanguage(lang)}
      />

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full bg-primary text-white py-2 rounded-md"
      >
        {loading ? "Analyzing..." : "Analyze Text"}
      </button>
    </div>
  );
};

export default MessageInput;
