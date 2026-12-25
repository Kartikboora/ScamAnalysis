import { useState, useEffect } from "react";
import Header from "@/components/Header";
import TrendingScams from "@/components/TrendingScams";
import ExampleMessages from "@/components/ExampleMessages";
import ResultSection, { AnalysisResult } from "@/components/ResultSection";
import FeedbackSection from "@/components/FeedbackSection";
import ErrorState from "@/components/ErrorState";
import Footer from "@/components/Footer";
import InputTabs from "@/components/InputTabs";
import { useExtensionReport } from "@/hooks/useExtensionReport";

type AppState = "idle" | "result" | "error";
type ErrorType = "api";

const Index = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [appState, setAppState] = useState<AppState>("idle");
  const [errorType, setErrorType] = useState<ErrorType>("api");

  // Listen for reports coming from the Chrome Extension
  const extensionReport = useExtensionReport();

  // Automatically load report and scroll to result when extension hands off data
  useEffect(() => {
    if (extensionReport?.analysis) {
      setResult(extensionReport.analysis as unknown as AnalysisResult);
      setAppState("result");

      // Smooth scroll to the result section
      setTimeout(() => {
        const resultSection = document.querySelector("[data-result-section]");
        if (resultSection) {
          resultSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    }
  }, [extensionReport]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <TrendingScams />

      <main className="flex-1">
        <ExampleMessages onSelectExample={() => {}} />

        <InputTabs
          onResult={(data) => {
            setResult(data);
            setAppState("result");
          }}
          onError={() => {
            setErrorType("api");
            setAppState("error");
          }}
        />

        {appState === "error" && (
          <ErrorState type={errorType} onRetry={() => setAppState("idle")} />
        )}

        {appState === "result" && result && (
          <div data-result-section>
            <ResultSection result={result} />
            <FeedbackSection />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;