import { Shield, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border/50 bg-secondary/30">
      <div className="container max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-display font-semibold text-foreground">ScamLens Bharat</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Protecting Indian citizens from digital fraud through AI-powered scam detection and education.
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-destructive fill-destructive" /> for India
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
