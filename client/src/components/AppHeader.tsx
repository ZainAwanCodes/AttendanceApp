import { GraduationCap } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface AppHeaderProps {
  title?: string;
}

export default function AppHeader({ title = "Attendance Manager" }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{title}</h1>
            <p className="text-xs text-muted-foreground">Syntax Squad</p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
