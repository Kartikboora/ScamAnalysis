import { useState } from "react";
import { ThumbsUp, ThumbsDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const FeedbackSection = () => {
  const [feedback, setFeedback] = useState<"positive" | "negative" | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFeedback = (type: "positive" | "negative") => {
    setFeedback(type);
    setSubmitted(true);
    // In a real app, this would send to analytics/API
  };

  if (submitted) {
    return (
      <section className="py-8 px-4">
        <div className="container max-w-4xl mx-auto">
          <Card className="p-6 bg-success/5 border-success/20 text-center">
            <div className="flex items-center justify-center gap-2 text-success">
              <Check className="w-5 h-5" />
              <span className="font-medium">Thank you for your feedback!</span>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 px-4">
      <div className="container max-w-4xl mx-auto">
        <Card className="p-6 bg-card border-border/50 shadow-card">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-foreground font-medium text-center sm:text-left">
              Was this analysis helpful?
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex items-center gap-2 border-success/30 hover:bg-success/10 hover:border-success/50 transition-all"
                onClick={() => handleFeedback("positive")}
              >
                <ThumbsUp className="w-5 h-5 text-success" />
                <span>Yes</span>
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 border-destructive/30 hover:bg-destructive/10 hover:border-destructive/50 transition-all"
                onClick={() => handleFeedback("negative")}
              >
                <ThumbsDown className="w-5 h-5 text-destructive" />
                <span>No</span>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default FeedbackSection;
