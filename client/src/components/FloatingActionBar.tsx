import { Button } from "@/components/ui/button";
import { Save, Check, X } from "lucide-react";

interface FloatingActionBarProps {
  onSave: () => void;
  onMarkAllPresent?: () => void;
  onMarkAllAbsent?: () => void;
  showMarkAllActions?: boolean;
}

export default function FloatingActionBar({ 
  onSave, 
  onMarkAllPresent, 
  onMarkAllAbsent,
  showMarkAllActions = false 
}: FloatingActionBarProps) {
  return (
    <div className="fixed bottom-20 right-6 flex flex-col gap-2 z-40">
      {showMarkAllActions && onMarkAllPresent && (
        <Button
          size="icon"
          variant="outline"
          className="h-12 w-12 rounded-full shadow-lg bg-card"
          onClick={onMarkAllPresent}
          title="Mark All Present"
          data-testid="button-mark-all-present"
        >
          <Check className="w-5 h-5" />
        </Button>
      )}
      {showMarkAllActions && onMarkAllAbsent && (
        <Button
          size="icon"
          variant="outline"
          className="h-12 w-12 rounded-full shadow-lg bg-card"
          onClick={onMarkAllAbsent}
          title="Mark All Absent"
          data-testid="button-mark-all-absent"
        >
          <X className="w-5 h-5" />
        </Button>
      )}
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl"
        onClick={onSave}
        data-testid="button-save"
      >
        <Save className="w-6 h-6" />
      </Button>
    </div>
  );
}
