import { TrendingUp, TrendingDown, Minus, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TrendingScam {
  id: string;
  name: string;
  risk: "High" | "Medium";
  trend: "up" | "stable" | "down";
  icon: string;
}

const trendingScams: TrendingScam[] = [
  { id: "1", name: "KYC Update Fraud", risk: "High", trend: "up", icon: "🏦" },
  { id: "2", name: "Fake Job Offers", risk: "High", trend: "up", icon: "💼" },
  { id: "3", name: "Lottery/Prize Scam", risk: "Medium", trend: "stable", icon: "🎰" },
  { id: "4", name: "Investment Schemes", risk: "High", trend: "up", icon: "📈" },
  { id: "5", name: "Delivery Fraud", risk: "Medium", trend: "stable", icon: "📦" },
];

const TrendIcon = ({ trend }: { trend: TrendingScam["trend"] }) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="w-4 h-4 text-destructive" />;
    case "down":
      return <TrendingDown className="w-4 h-4 text-success" />;
    default:
      return <Minus className="w-4 h-4 text-muted-foreground" />;
  }
};

const TrendingScams = () => {
  return (
    <section className="py-8 px-4 bg-secondary/50">
      <div className="container max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <AlertTriangle className="w-5 h-5 text-warning" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
            Trending Scams in India
          </h2>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          {trendingScams.map((scam) => (
            <Card
              key={scam.id}
              className="flex-shrink-0 w-48 sm:w-56 p-4 bg-card border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{scam.icon}</span>
                <TrendIcon trend={scam.trend} />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-2 line-clamp-2">
                {scam.name}
              </h3>
              <Badge
                variant={scam.risk === "High" ? "destructive" : "secondary"}
                className={scam.risk === "High" 
                  ? "bg-destructive/10 text-destructive border-destructive/20" 
                  : "bg-warning/10 text-warning border-warning/20"
                }
              >
                {scam.risk} Risk
              </Badge>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingScams;
