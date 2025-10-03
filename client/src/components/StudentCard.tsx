import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { type Student } from "@shared/schema";
import { User } from "lucide-react";

interface StudentCardProps {
  student: Student;
  isPresent: boolean;
  onToggle: (rollNo: string) => void;
  onClick: () => void;
}

export default function StudentCard({
  student,
  isPresent,
  onToggle,
  onClick,
}: StudentCardProps) {
  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <Card
      className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-all group"
      onClick={onClick}
      data-testid={`student-card-${student.rollNo}`}
    >
      <div className="flex items-center gap-4">
        <div onClick={(e) => e.stopPropagation()} className="flex-shrink-0">
          <Checkbox
            checked={isPresent}
            onCheckedChange={() => onToggle(student.rollNo)}
            data-testid={`checkbox-${student.rollNo}`}
            className="w-5 h-5"
          />
        </div>
        
        <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${
          isPresent ? 'bg-chart-2/10 text-chart-2' : 'bg-muted text-muted-foreground'
        } font-semibold flex-shrink-0 transition-all group-hover:scale-105`}>
          {initials || <User className="w-5 h-5" />}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
            {student.name}
          </p>
          <p className="text-sm text-muted-foreground">Roll No: {student.rollNo}</p>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
          isPresent 
            ? 'bg-chart-2/10 text-chart-2' 
            : 'bg-chart-3/10 text-chart-3'
        }`}>
          {isPresent ? 'Present' : 'Absent'}
        </div>
      </div>
    </Card>
  );
}
