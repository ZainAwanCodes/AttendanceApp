import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-gradient-to-br from-primary via-primary/90 to-primary/80 flex items-center justify-center transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      data-testid="splash-screen"
    >
      <div className="text-center px-6 max-w-2xl">
        <div className="animate-in fade-in zoom-in duration-700">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <GraduationCap className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3">
            Attendance Manager
          </h1>
          <div className="h-1 w-32 bg-white/30 mx-auto mb-8 rounded-full" />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom duration-700 delay-300 mb-12">
          <p className="text-xl text-white/90 mb-2">Developed by</p>
          <p className="text-3xl font-semibold text-white">Syntax Squad</p>
        </div>

        <Card className="animate-in fade-in slide-in-from-bottom duration-700 delay-500 bg-white/10 backdrop-blur-sm border-white/20 p-6 max-h-40 overflow-y-auto">
          <div className="text-white/80 space-y-2 text-sm">
            <p className="font-medium text-white">Team Credits:</p>
            <p>Group Leader: [Your Name Here]</p>
            <p>A modern, efficient attendance tracking system</p>
            <p>Built with React, TypeScript, and Tailwind CSS</p>
            <p>Featuring dark mode, local storage, and beautiful analytics</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
