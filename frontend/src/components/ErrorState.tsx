import { AlertCircle, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  type: "empty" | "api" | "timeout" | "invalid";
  onRetry?: () => void;
}

const errorMessages = {
  empty: {
    title: "No message entered",
    description: "Please paste a suspicious message to analyze",
    showRetry: false,
  },
  api: {
    title: "Unable to analyze message",
    description: "Our servers are temporarily unavailable. Please try again in a moment.",
    showRetry: true,
  },
  timeout: {
    title: "Analysis took too long",
    description: "The request timed out. Please try again with a shorter message.",
    showRetry: true,
  },
  invalid: {
    title: "Could not process message",
    description: "The message format couldn't be analyzed. Please check and try again.",
    showRetry: true,
  },
};

const ErrorState = ({ type, onRetry }: ErrorStateProps) => {
  const error = errorMessages[type];

  return (
    <section className="py-8 px-4 animate-fade-up">
      <div className="container max-w-4xl mx-auto">
        <Card className="p-6 sm:p-8 bg-destructive/5 border-destructive/20">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                {error.title}
              </h3>
              <p className="text-muted-foreground">
                {error.description}
              </p>
            </div>
            {error.showRetry && onRetry && (
              <Button
                variant="outline"
                onClick={onRetry}
                className="mt-2 border-primary/30 hover:bg-primary/5"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ErrorState;
