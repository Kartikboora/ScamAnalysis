import { useState, useEffect, useRef } from "react";

interface AnimatedRiskBarProps {
  score: number; // 0-1
}

const getProgressColor = (score: number): string => {
  if (score >= 0.7) return "bg-destructive";
  if (score >= 0.4) return "bg-warning";
  return "bg-success";
};

const getGradientColor = (score: number): string => {
  if (score >= 0.7) return "from-destructive to-destructive/70";
  if (score >= 0.4) return "from-warning to-warning/70";
  return "from-success to-success/70";
};

const AnimatedRiskBar = ({ score }: AnimatedRiskBarProps) => {
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  
  const targetPercentage = Math.round(score * 100);
  const duration = 1500; // 1.5 seconds

  useEffect(() => {
    // Reset and start animation
    setAnimatedWidth(0);
    setAnimatedPercentage(0);
    startTimeRef.current = null;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic function for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      const currentWidth = easeOut * targetPercentage;
      const currentPercentage = Math.round(easeOut * targetPercentage);
      
      setAnimatedWidth(currentWidth);
      setAnimatedPercentage(currentPercentage);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [score, targetPercentage]);

  return (
    <div className="mt-6">
      <div className="flex justify-between text-sm text-muted-foreground mb-2">
        <span>Safe</span>
        <span className="font-semibold text-foreground">{animatedPercentage}%</span>
        <span>High Risk</span>
      </div>
      <div className="relative h-4 bg-muted rounded-full overflow-hidden">
        {/* Background glow effect */}
        <div 
          className={`absolute inset-y-0 left-0 ${getProgressColor(score)} opacity-20 blur-sm transition-all duration-100`}
          style={{ width: `${animatedWidth + 5}%` }}
        />
        {/* Main progress bar */}
        <div 
          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getGradientColor(score)} rounded-full shadow-lg`}
          style={{ width: `${animatedWidth}%` }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
        {/* Tick marks */}
        <div className="absolute inset-0 flex justify-between px-1">
          {[0, 25, 50, 75, 100].map((mark) => (
            <div 
              key={mark} 
              className="w-0.5 h-full bg-background/30"
              style={{ marginLeft: mark === 0 ? 0 : undefined }}
            />
          ))}
        </div>
      </div>
      {/* Risk zones labels */}
      <div className="flex justify-between mt-1 text-xs">
        <span className="text-success font-medium">Low Risk</span>
        <span className="text-warning font-medium">Medium</span>
        <span className="text-destructive font-medium">High Risk</span>
      </div>
    </div>
  );
};

export default AnimatedRiskBar;
