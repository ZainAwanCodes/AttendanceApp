import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { type Student } from "@shared/schema";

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
      className="p-4 hover-elevate cursor-pointer"
      onClick={onClick}
      data-testid={`student-card-${student.rollNo}`}
    >
      <div className="flex items-center gap-4">
        <Checkbox
          checked={isPresent}
          onCheckedChange={() => onToggle(student.rollNo)}
          onClick={(e) => e.stopPropagation()}
          data-testid={`checkbox-${student.rollNo}`}
        />
        
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold flex-shrink-0">
          {initials}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground truncate">{student.name}</p>
          <p className="text-sm text-muted-foreground">Roll No: {student.rollNo}</p>
        </div>
      </div>
    </Card>
  );
}
