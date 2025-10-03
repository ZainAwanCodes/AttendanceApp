import AppHeader from "@/components/AppHeader";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/lib/theme-provider";
import { Moon, Sun, Info, Palette } from "lucide-react";

export default function Settings() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background" data-testid="page-settings">
      <AppHeader title="Settings" />
      
      <div className="max-w-4xl mx-auto px-4 py-6 pb-24 space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Palette className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
          </div>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  {theme === "dark" ? (
                    <Moon className="w-4 h-4 text-primary" />
                  ) : (
                    <Sun className="w-4 h-4 text-primary" />
                  )}
                  <Label htmlFor="dark-mode" className="text-base font-medium">
                    {theme === "dark" ? "Dark Mode" : "Light Mode"}
                  </Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Toggle between light and dark theme for comfortable viewing
                </p>
              </div>
              <Switch
                id="dark-mode"
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                data-testid="switch-theme"
              />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">About</h2>
          </div>

          <Card className="p-6 space-y-6">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Attendance Manager</h3>
              <p className="text-sm text-muted-foreground">Version 1.0.0</p>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Developed by</h3>
              <p className="text-sm text-muted-foreground">Syntax Squad</p>
              <p className="text-xs text-muted-foreground">
                A modern attendance tracking system built with React, TypeScript, and Tailwind CSS
              </p>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Features</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mark and track student attendance</li>
                <li>• View attendance history and analytics</li>
                <li>• Dark mode support</li>
                <li>• Local data storage</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
