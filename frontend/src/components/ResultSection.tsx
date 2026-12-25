// import {
//   Shield,
//   AlertTriangle,
//   CheckCircle,
//   Lightbulb,
//   ExternalLink,
//   Tag,
// } from "lucide-react";
// import { Card } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import AnimatedRiskBar from "./AnimatedRiskBar";

// export type AnalysisResult = {
//   input_type: "text" | "url" | "image" | "audio";
//   is_scam: boolean;
//   risk_score: number;
//   risk_label: string;
//   scam_type: string;
//   psychological_tricks: string[];
//   url_red_flags?: string[]; // ONLY for URL
//   explanation: string;
//   action_advice: string[];
//   language: string;
// };

// interface ResultSectionProps {
//   result: AnalysisResult;
// }

// const getRiskLevel = (
//   score: number
// ): {
//   label: string;
//   color: string;
//   bgClass: string;
//   icon: React.ReactNode;
// } => {
//   if (score >= 0.7) {
//     return {
//       label: "High Risk Scam",
//       color: "text-destructive",
//       bgClass: "bg-destructive/10 border-destructive/30",
//       icon: <AlertTriangle className="w-8 h-8 text-destructive" />,
//     };
//   } else if (score >= 0.4) {
//     return {
//       label: "Medium Risk",
//       color: "text-warning",
//       bgClass: "bg-warning/10 border-warning/30",
//       icon: <AlertTriangle className="w-8 h-8 text-warning" />,
//     };
//   } else {
//     return {
//       label: "Likely Safe",
//       color: "text-success",
//       bgClass: "bg-success/10 border-success/30",
//       icon: <CheckCircle className="w-8 h-8 text-success" />,
//     };
//   }
// };

// const ResultSection = ({ result }: ResultSectionProps) => {
//   const riskLevel = getRiskLevel(result.risk_score);
//   const riskPercentage = Math.round(result.risk_score * 100);

//   return (
//     <section className="py-8 px-4 animate-fade-up">
//       <div className="container max-w-4xl mx-auto space-y-6">
//         {/* Verdict Card */}
//         <Card className={`p-6 sm:p-8 border-2 ${riskLevel.bgClass} shadow-lg`}>
//           <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
//             <div className="flex-shrink-0 animate-pulse-ring">
//               {riskLevel.icon}
//             </div>

//             <div className="text-center sm:text-left flex-1">
//               <h3
//                 className={`font-display text-2xl sm:text-3xl font-bold ${riskLevel.color}`}
//               >
//                 {riskLevel.label}
//               </h3>
//               <p className="text-muted-foreground mt-1">
//                 {result.is_scam
//                   ? "This message shows characteristics of a scam"
//                   : "This message appears to be legitimate"}
//               </p>
//             </div>

//             <div className="flex-shrink-0 text-center">
//               <div className={`text-4xl font-bold ${riskLevel.color}`}>
//                 {riskPercentage}%
//               </div>
//               <div className="text-sm text-muted-foreground">Risk Score</div>
//             </div>
//           </div>

//           <AnimatedRiskBar score={result.risk_score} />
//         </Card>

//         {/* Scam Type */}
//         {result.is_scam && (
//           <Card className="p-4 sm:p-6 bg-card border-2 border-primary/20 shadow-card">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-primary/10">
//                 <Tag className="w-5 h-5 text-primary" />
//               </div>
//               <div>
//                 <span className="text-sm text-muted-foreground">
//                   Scam Type Detected
//                 </span>
//                 <h4 className="font-display text-lg sm:text-xl font-bold text-foreground">
//                   {result.scam_type}
//                 </h4>
//               </div>
//             </div>
//           </Card>
//         )}

//         {/* Explanation */}
//         <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-card">
//           <h3 className="font-display text-xl sm:text-2xl font-bold mb-4">
//             {result.is_scam ? "Why is this a scam?" : "Why is this safe?"}
//           </h3>

//           <div className="space-y-4">
//             <div className="flex flex-wrap gap-2">
//               <Badge className="bg-primary/10 text-primary border-primary/20">
//                 {result.scam_type}
//               </Badge>

//               {result.psychological_tricks.map((trick, idx) => (
//                 <Badge
//                   key={idx}
//                   className="bg-saffron/10 text-saffron border-saffron/20"
//                 >
//                   {trick}
//                 </Badge>
//               ))}
//             </div>

//             <p className="text-foreground/80 leading-relaxed text-base sm:text-lg">
//               {result.explanation}
//             </p>
//           </div>
//         </Card>

//         {/* URL Red Flags (ONLY for URL input) */}
//         {result.input_type === "url" &&
//           result.url_red_flags &&
//           result.url_red_flags.length > 0 && (
//             <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-card">
//               <h3 className="font-display text-xl font-bold mb-4">
//                 Suspicious URL Indicators
//               </h3>

//               <ul className="space-y-3">
//                 {result.url_red_flags.map((flag, idx) => (
//                   <li
//                     key={idx}
//                     className="flex items-start gap-3 text-foreground/80"
//                   >
//                     <AlertTriangle className="w-4 h-4 text-warning mt-1" />
//                     {flag}
//                   </li>
//                 ))}
//               </ul>
//             </Card>
//           )}

//         {/* Action Advice */}
//         <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-card">
//           <div className="flex items-center gap-3 mb-4">
//             <Lightbulb className="w-6 h-6 text-saffron" />
//             <h3 className="font-display text-xl sm:text-2xl font-bold">
//               What should I do next?
//             </h3>
//           </div>

//           <ul className="space-y-3">
//             {result.action_advice.map((advice, index) => (
//               <li
//                 key={index}
//                 className="flex items-start gap-3 text-foreground/80"
//               >
//                 <CheckCircle className="w-5 h-5 text-success mt-0.5" />
//                 <span className="text-base sm:text-lg">{advice}</span>
//               </li>
//             ))}
//           </ul>

//           {result.is_scam && (
//             <div className="mt-6 pt-6 border-t border-border/50">
//               <a
//                 href="https://cybercrime.gov.in"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium"
//               >
//                 <Shield className="w-5 h-5" />
//                 Report to cybercrime.gov.in
//                 <ExternalLink className="w-4 h-4" />
//               </a>
//             </div>
//           )}
//         </Card>
//       </div>
//     </section>
//   );
// };

// export default ResultSection;
function normalizeLang(lang?: string) {
  if (!lang) return "en";

  if (lang.startsWith("hin")) return "hi";
  if (lang.startsWith("ben")) return "bn";
  if (lang.startsWith("tam")) return "ta";
  if (lang.startsWith("tel")) return "te";
  if (lang.startsWith("mar")) return "mr";
  if (lang.startsWith("guj")) return "gu";
  if (lang.startsWith("kan")) return "kn";
  if (lang.startsWith("mal")) return "ml";
  if (lang.startsWith("pan")) return "pa";
  if (lang.startsWith("urd")) return "ur";

  return "en";
}

import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  ExternalLink,
  Tag,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AnimatedRiskBar from "./AnimatedRiskBar";

export type AnalysisResult = {
  input_type: "text" | "url" | "image" | "audio";
  is_scam: boolean;
  risk_score: number;
  risk_label: string;
  scam_type: string;
  psychological_tricks: string[];
  url_red_flags?: string[];
  explanation: string;
  action_advice: string[];
  language: string;
};

/* ---------------- LANGUAGE LABELS ---------------- */
const UI_TEXT: Record<string, any> = {
  en: {
    highRisk: "High Risk Scam",
    mediumRisk: "Medium Risk",
    safe: "Likely Safe",
    scamMsg: "This message shows characteristics of a scam",
    safeMsg: "This message appears to be legitimate",
    whyScam: "Why is this a scam?",
    whySafe: "Why is this safe?",
    nextSteps: "What should I do next?",
    urlFlags: "Suspicious URL Indicators",
    report: "Report to cybercrime.gov.in",
    scamType: "Scam Type Detected",
    riskScore: "Risk Score",
  },

  hi: {
    highRisk: "उच्च जोखिम वाला घोटाला",
    mediumRisk: "मध्यम जोखिम",
    safe: "संभावित रूप से सुरक्षित",
    scamMsg: "यह संदेश घोटाले के संकेत दिखाता है",
    safeMsg: "यह संदेश वैध प्रतीत होता है",
    whyScam: "यह घोटाला क्यों है?",
    whySafe: "यह सुरक्षित क्यों है?",
    nextSteps: "अब मुझे क्या करना चाहिए?",
    urlFlags: "संदिग्ध URL संकेत",
    report: "cybercrime.gov.in पर रिपोर्ट करें",
    scamType: "घोटाले का प्रकार",
    riskScore: "जोखिम स्कोर",
  },

  bn: {
    highRisk: "উচ্চ ঝুঁকির প্রতারণা",
    mediumRisk: "মাঝারি ঝুঁকি",
    safe: "সম্ভবত নিরাপদ",
    scamMsg: "এই বার্তায় প্রতারণার লক্ষণ রয়েছে",
    safeMsg: "এই বার্তাটি বৈধ বলে মনে হচ্ছে",
    whyScam: "এটি কেন প্রতারণা?",
    whySafe: "এটি কেন নিরাপদ?",
    nextSteps: "এরপর আমার কী করা উচিত?",
    urlFlags: "সন্দেহজনক URL সূচক",
    report: "cybercrime.gov.in-এ রিপোর্ট করুন",
    scamType: "সনাক্ত প্রতারণার ধরন",
    riskScore: "ঝুঁকি স্কোর",
  },

  ta: {
    highRisk: "அதிக ஆபத்தான மோசடி",
    mediumRisk: "மிதமான ஆபத்து",
    safe: "பாதுகாப்பாக இருக்க வாய்ப்பு உள்ளது",
    scamMsg: "இந்த செய்தியில் மோசடியின் அறிகுறிகள் உள்ளன",
    safeMsg: "இந்த செய்தி நம்பகமானதாக தெரிகிறது",
    whyScam: "இது ஏன் மோசடி?",
    whySafe: "இது ஏன் பாதுகாப்பானது?",
    nextSteps: "அடுத்ததாக நான் என்ன செய்ய வேண்டும்?",
    urlFlags: "சந்தேகமான URL குறிகாட்டிகள்",
    report: "cybercrime.gov.in-க்கு புகார் அளிக்கவும்",
    scamType: "கண்டறியப்பட்ட மோசடி வகை",
    riskScore: "ஆபத்து மதிப்பெண்",
  },

  te: {
    highRisk: "అధిక ప్రమాద మోసం",
    mediumRisk: "మధ్యస్థ ప్రమాదం",
    safe: "సాధ్యమైనంత వరకు సురక్షితం",
    scamMsg: "ఈ సందేశంలో మోసానికి సంబంధించిన లక్షణాలు ఉన్నాయి",
    safeMsg: "ఈ సందేశం నిజమైనదిగా కనిపిస్తుంది",
    whyScam: "ఇది ఎందుకు మోసం?",
    whySafe: "ఇది ఎందుకు సురక్షితం?",
    nextSteps: "తరువాత నేను ఏమి చేయాలి?",
    urlFlags: "సందేహాస్పద URL సూచనలు",
    report: "cybercrime.gov.in కి నివేదించండి",
    scamType: "గుర్తించబడిన మోసం రకం",
    riskScore: "ప్రమాద స్కోర్",
  },

  mr: {
    highRisk: "उच्च जोखमीचा घोटाळा",
    mediumRisk: "मध्यम धोका",
    safe: "बहुधा सुरक्षित",
    scamMsg: "या संदेशात घोटाळ्याची लक्षणे आहेत",
    safeMsg: "हा संदेश वैध वाटतो",
    whyScam: "हा घोटाळा का आहे?",
    whySafe: "हा सुरक्षित का आहे?",
    nextSteps: "आता मला काय करावे?",
    urlFlags: "संशयास्पद URL संकेत",
    report: "cybercrime.gov.in वर तक्रार करा",
    scamType: "ओळखलेला घोटाळ्याचा प्रकार",
    riskScore: "जोखीम स्कोअर",
  },

  gu: {
    highRisk: "ઉચ્ચ જોખમની છેતરપિંડી",
    mediumRisk: "મધ્યમ જોખમ",
    safe: "શક્યતઃ સુરક્ષિત",
    scamMsg: "આ સંદેશમાં છેતરપિંડીના લક્ષણો દેખાય છે",
    safeMsg: "આ સંદેશ યોગ્ય લાગે છે",
    whyScam: "આ છેતરપિંડી કેમ છે?",
    whySafe: "આ સુરક્ષિત કેમ છે?",
    nextSteps: "હવે મને શું કરવું જોઈએ?",
    urlFlags: "શંકાસ્પદ URL સંકેતો",
    report: "cybercrime.gov.in પર રિપોર્ટ કરો",
    scamType: "ઓળખાયેલી છેતરપિંડીનો પ્રકાર",
    riskScore: "જોખમ સ્કોર",
  },

  kn: {
    highRisk: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಮೋಸ",
    mediumRisk: "ಮಧ್ಯಮ ಅಪಾಯ",
    safe: "ಬಹುಶಃ ಸುರಕ್ಷಿತ",
    scamMsg: "ಈ ಸಂದೇಶದಲ್ಲಿ ಮೋಸದ ಲಕ್ಷಣಗಳಿವೆ",
    safeMsg: "ಈ ಸಂದೇಶ ನಿಜವಾದಂತೆ ಕಾಣುತ್ತದೆ",
    whyScam: "ಇದು ಮೋಸ ಏಕೆ?",
    whySafe: "ಇದು ಸುರಕ್ಷಿತ ಏಕೆ?",
    nextSteps: "ಮುಂದೆ ನಾನು ಏನು ಮಾಡಬೇಕು?",
    urlFlags: "ಸಂದೇಹಾಸ್ಪದ URL ಸೂಚನೆಗಳು",
    report: "cybercrime.gov.in ಗೆ ವರದಿ ಮಾಡಿ",
    scamType: "ಗುರುತಿಸಲಾದ ಮೋಸದ ಪ್ರಕಾರ",
    riskScore: "ಅಪಾಯ ಅಂಕ",
  },

  ml: {
    highRisk: "ഉയർന്ന അപകടസാധ്യതയുള്ള തട്ടിപ്പ്",
    mediumRisk: "മധ്യമ അപകടസാധ്യത",
    safe: "സാധ്യതയേറിയ സുരക്ഷിതം",
    scamMsg: "ഈ സന്ദേശത്തിൽ തട്ടിപ്പിന്റെ ലക്ഷണങ്ങളുണ്ട്",
    safeMsg: "ഈ സന്ദേശം നിയമാനുസൃതമാണെന്ന് തോന്നുന്നു",
    whyScam: "ഇത് എന്തുകൊണ്ട് തട്ടിപ്പാണ്?",
    whySafe: "ഇത് എന്തുകൊണ്ട് സുരക്ഷിതമാണ്?",
    nextSteps: "അടുത്തതായി ഞാൻ എന്ത് ചെയ്യണം?",
    urlFlags: "സംശയാസ്പദ URL സൂചനകൾ",
    report: "cybercrime.gov.in-ൽ റിപ്പോർട്ട് ചെയ്യുക",
    scamType: "കണ്ടെത്തിയ തട്ടിപ്പിന്റെ തരം",
    riskScore: "അപകട സ്കോർ",
  },

  pa: {
    highRisk: "ਉੱਚ ਖਤਰੇ ਵਾਲੀ ਠੱਗੀ",
    mediumRisk: "ਦਰਮਿਆਨਾ ਖਤਰਾ",
    safe: "ਸੰਭਵਤ ਸੁਰੱਖਿਅਤ",
    scamMsg: "ਇਸ ਸੁਨੇਹੇ ਵਿੱਚ ਠੱਗੀ ਦੇ ਲੱਛਣ ਹਨ",
    safeMsg: "ਇਹ ਸੁਨੇਹਾ ਠੀਕ ਲੱਗਦਾ ਹੈ",
    whyScam: "ਇਹ ਠੱਗੀ ਕਿਉਂ ਹੈ?",
    whySafe: "ਇਹ ਸੁਰੱਖਿਅਤ ਕਿਉਂ ਹੈ?",
    nextSteps: "ਅਗਲਾ ਕਦਮ ਕੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?",
    urlFlags: "ਸ਼ੱਕੀ URL ਸੰਕੇਤ",
    report: "cybercrime.gov.in ਨੂੰ ਰਿਪੋਰਟ ਕਰੋ",
    scamType: "ਪਤਾ ਲੱਗੀ ਠੱਗੀ ਦੀ ਕਿਸਮ",
    riskScore: "ਖਤਰੇ ਦਾ ਸਕੋਰ",
  },

  ur: {
    highRisk: "انتہائی خطرناک فراڈ",
    mediumRisk: "درمیانی خطرہ",
    safe: "ممکنہ طور پر محفوظ",
    scamMsg: "اس پیغام میں فراڈ کی علامات موجود ہیں",
    safeMsg: "یہ پیغام درست معلوم ہوتا ہے",
    whyScam: "یہ فراڈ کیوں ہے؟",
    whySafe: "یہ محفوظ کیوں ہے؟",
    nextSteps: "مجھے اب کیا کرنا چاہیے؟",
    urlFlags: "مشکوک URL اشارے",
    report: "cybercrime.gov.in پر رپورٹ کریں",
    scamType: "شناخت شدہ فراڈ کی قسم",
    riskScore: "خطرے کا اسکور",
  },
};

const getRiskLevel = (score: number) => {
  if (score >= 0.7) {
    return {
      key: "highRisk",
      color: "text-destructive",
      bgClass: "bg-destructive/10 border-destructive/30",
      icon: <AlertTriangle className="w-8 h-8 text-destructive" />,
    };
  } else if (score >= 0.4) {
    return {
      key: "mediumRisk",
      color: "text-warning",
      bgClass: "bg-warning/10 border-warning/30",
      icon: <AlertTriangle className="w-8 h-8 text-warning" />,
    };
  } else {
    return {
      key: "safe",
      color: "text-success",
      bgClass: "bg-success/10 border-success/30",
      icon: <CheckCircle className="w-8 h-8 text-success" />,
    };
  }
};

interface Props {
  result: AnalysisResult;
}

const ResultSection = ({ result }: Props) => {
  const lang = normalizeLang(result.language);
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const risk = getRiskLevel(result.risk_score);
  const riskPercentage = Math.round(result.risk_score * 100);

  return (
    <section className="py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Verdict */}
        <Card className={`p-6 border-2 ${risk.bgClass}`}>
          <div className="flex items-center gap-6">
            {risk.icon}
            <div className="flex-1">
              <h3 className={`text-2xl font-bold ${risk.color}`}>
                {t[risk.key]}
              </h3>
              <p className="text-muted-foreground">
                {result.is_scam ? t.scamMsg : t.safeMsg}
              </p>
            </div>
            <div className="text-right">
              <div className={`text-3xl font-bold ${risk.color}`}>
                {riskPercentage}%
              </div>
              <div className="text-sm">{t.riskScore}</div>
            </div>
          </div>
          <AnimatedRiskBar score={result.risk_score} />
        </Card>

        {/* Scam Type */}
        {result.is_scam && (
          <Card className="p-6">
            <div className="flex gap-3 items-center">
              <Tag />
              <div>
                <span className="text-sm text-muted-foreground">
                  {t.scamType}
                </span>
                <h4 className="text-lg font-bold">{result.scam_type}</h4>
              </div>
            </div>
          </Card>
        )}

        {/* Explanation */}
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-3">
            {result.is_scam ? t.whyScam : t.whySafe}
          </h3>

          <div className="flex flex-wrap gap-2 mb-3">
            {(result.psychological_tricks || []).map((trick, i) => (
              <Badge key={i}>{trick}</Badge>
            ))}
          </div>

          <p>{result.explanation}</p>
        </Card>

        {/* URL Flags */}
        {result.input_type === "url" && (result.url_red_flags || []).length > 0 && (
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-3">{t.urlFlags}</h3>
            <ul className="space-y-2">
              {(result.url_red_flags || []).map((flag, i) => (
                <li key={i} className="flex gap-2">
                  <AlertTriangle className="w-4 h-4 mt-1" />
                  {flag}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Actions */}
  <Card className="p-6">
  <div className="flex gap-3 items-center mb-4">
    <Lightbulb />
    <h3 className="text-xl font-bold">{t.nextSteps}</h3>
  </div>

  <ul className="space-y-2">
    {(result.action_advice ?? []).map((a, i) => (
      <li key={i} className="flex gap-2">
        <CheckCircle className="w-5 h-5" />
        {a}
      </li>
    ))}
  </ul>

  {result.is_scam && (
    <a
      href="https://cybercrime.gov.in"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 mt-4 text-primary"
    >
      <Shield />
      {t.report}
      <ExternalLink />
    </a>
  )}
</Card>
      </div>
    </section>
  );
};

export default ResultSection;
