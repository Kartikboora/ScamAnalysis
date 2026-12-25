import { Shield } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="gradient-hero py-8 px-4 sm:py-12 relative">
      {/* Theme Toggle - Top Right */}
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="container max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <Shield className="w-10 h-10 sm:w-12 sm:h-12 text-primary-foreground" />
            <div className="absolute inset-0 bg-primary-foreground/20 rounded-full blur-xl animate-pulse-ring" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
            ScamLens Bharat
          </h1>
        </div>
        <p className="text-primary-foreground/90 text-lg sm:text-xl font-medium max-w-xl mx-auto">
          Understand scams before they trap you
        </p>
        <div className="mt-4 flex items-center justify-center gap-2 text-primary-foreground/70 text-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-success animate-pulse" />
          AI-Powered Protection for India
        </div>
      </div>
    </header>
  );
};

export default Header;
