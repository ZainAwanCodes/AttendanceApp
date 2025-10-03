import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/lib/theme-provider";

export default function Settings() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen pb-24 px-4 pt-6 max-w-2xl mx-auto" data-testid="page-settings">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Settings</h1>

      <div className="space-y-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode" className="text-base">
                Dark Mode
              </Label>
              <p className="text-sm text-muted-foreground">
                Toggle between light and dark theme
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

        <Card className="p-6">
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">About</h3>
            <p className="text-sm text-muted-foreground">
              Attendance Manager v1.0
            </p>
            <p className="text-sm text-muted-foreground">
              Developed by Syntax Squad
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
