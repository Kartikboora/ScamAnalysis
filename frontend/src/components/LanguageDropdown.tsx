import { useState, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LanguageDropdownProps {
  text: string;
  onLanguageChange?: (language: string) => void;
}

const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", script: "Latin" },
  { code: "hi", name: "Hindi", script: "Devanagari" },
  { code: "ta", name: "Tamil", script: "Tamil" },
  { code: "te", name: "Telugu", script: "Telugu" },
  { code: "bn", name: "Bengali", script: "Bengali" },
  { code: "mr", name: "Marathi", script: "Devanagari" },
  { code: "gu", name: "Gujarati", script: "Gujarati" },
  { code: "kn", name: "Kannada", script: "Kannada" },
  { code: "ml", name: "Malayalam", script: "Malayalam" },
  { code: "pa", name: "Punjabi", script: "Gurmukhi" },
  { code: "or", name: "Odia", script: "Odia" },
  { code: "ur", name: "Urdu", script: "Arabic" },
];

// Simple language detection based on Unicode ranges
const detectLanguage = (text: string): string => {
  if (!text.trim()) return "en";
  
  const charCounts: Record<string, number> = {};
  
  for (const char of text) {
    const code = char.charCodeAt(0);
    
    // Devanagari (Hindi, Marathi, etc.)
    if (code >= 0x0900 && code <= 0x097F) {
      charCounts["hi"] = (charCounts["hi"] || 0) + 1;
    }
    // Tamil
    else if (code >= 0x0B80 && code <= 0x0BFF) {
      charCounts["ta"] = (charCounts["ta"] || 0) + 1;
    }
    // Telugu
    else if (code >= 0x0C00 && code <= 0x0C7F) {
      charCounts["te"] = (charCounts["te"] || 0) + 1;
    }
    // Bengali
    else if (code >= 0x0980 && code <= 0x09FF) {
      charCounts["bn"] = (charCounts["bn"] || 0) + 1;
    }
    // Gujarati
    else if (code >= 0x0A80 && code <= 0x0AFF) {
      charCounts["gu"] = (charCounts["gu"] || 0) + 1;
    }
    // Kannada
    else if (code >= 0x0C80 && code <= 0x0CFF) {
      charCounts["kn"] = (charCounts["kn"] || 0) + 1;
    }
    // Malayalam
    else if (code >= 0x0D00 && code <= 0x0D7F) {
      charCounts["ml"] = (charCounts["ml"] || 0) + 1;
    }
    // Gurmukhi (Punjabi)
    else if (code >= 0x0A00 && code <= 0x0A7F) {
      charCounts["pa"] = (charCounts["pa"] || 0) + 1;
    }
    // Odia
    else if (code >= 0x0B00 && code <= 0x0B7F) {
      charCounts["or"] = (charCounts["or"] || 0) + 1;
    }
    // Arabic script (Urdu)
    else if (code >= 0x0600 && code <= 0x06FF) {
      charCounts["ur"] = (charCounts["ur"] || 0) + 1;
    }
    // Latin (English)
    else if ((code >= 0x0041 && code <= 0x005A) || (code >= 0x0061 && code <= 0x007A)) {
      charCounts["en"] = (charCounts["en"] || 0) + 1;
    }
  }
  
  // Return the language with the highest count
  let maxLang = "en";
  let maxCount = 0;
  
  for (const [lang, count] of Object.entries(charCounts)) {
    if (count > maxCount) {
      maxCount = count;
      maxLang = lang;
    }
  }
  
  return maxLang;
};

const LanguageDropdown = ({ text, onLanguageChange }: LanguageDropdownProps) => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [isAutoDetected, setIsAutoDetected] = useState(false);

  useEffect(() => {
    if (text.trim().length > 10) {
      const detected = detectLanguage(text);
      setSelectedLanguage(detected);
      setIsAutoDetected(true);
      onLanguageChange?.(detected);
    }
  }, [text, onLanguageChange]);

  const handleChange = (value: string) => {
    setSelectedLanguage(value);
    setIsAutoDetected(false);
    onLanguageChange?.(value);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-muted-foreground" />
        <Select value={selectedLanguage} onValueChange={handleChange}>
          <SelectTrigger className="w-[180px] bg-card border-border/50">
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border z-50">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <SelectItem 
                key={lang.code} 
                value={lang.code}
                className="hover:bg-accent focus:bg-accent"
              >
                {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {isAutoDetected && (
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
          Language auto-detected. You can change it if needed.
        </p>
      )}
    </div>
  );
};

export default LanguageDropdown;
