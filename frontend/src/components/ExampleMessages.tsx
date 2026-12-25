import { Lightbulb, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ExampleMessagesProps {
  onSelectExample: (message: string) => void;
}

const SCAM_EXAMPLE = `URGENT: Your SBI account will be blocked in 24 hours! 
Update KYC immediately to avoid suspension. 
Click here: https://sbi-kyc-update.xyz/verify
OTP: 847291

- SBI Security Team`;

const SAFE_EXAMPLE = `Hi! Just wanted to confirm our meeting tomorrow at 3 PM at the office. 
Let me know if the timing works for you.

Thanks,
Priya`;

const ExampleMessages = ({ onSelectExample }: ExampleMessagesProps) => {
  return (
    <section className="py-8 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-saffron" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
            Try a Sample Message
          </h2>
        </div>
        <p className="text-muted-foreground mb-6">
          Click below to see how ScamLens analyzes different types of messages
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="outline"
            className="flex-1 h-auto py-4 px-6 border-destructive/30 hover:bg-destructive/5 hover:border-destructive/50 group transition-all duration-300"
            onClick={() => onSelectExample(SCAM_EXAMPLE)}
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-destructive group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-semibold text-foreground">Example Scam Message</div>
                <div className="text-sm text-muted-foreground">Try a suspicious KYC scam</div>
              </div>
            </div>
          </Button>
          
          <Button
            variant="outline"
            className="flex-1 h-auto py-4 px-6 border-success/30 hover:bg-success/5 hover:border-success/50 group transition-all duration-300"
            onClick={() => onSelectExample(SAFE_EXAMPLE)}
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-success group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-semibold text-foreground">Example Safe Message</div>
                <div className="text-sm text-muted-foreground">Try a normal conversation</div>
              </div>
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ExampleMessages;
