import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type Subject } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { User, Award, TrendingUp } from "lucide-react";

interface Student {
  rollNo: string;
  name: string;
  registrationNo: string;
}

interface StudentProfileModalProps {
  student: Student | null;
  subject: Subject;
  attendancePercentage: number;
  onClose: () => void;
}

export default function StudentProfileModal({
  student,
  subject,
  attendancePercentage,
  onClose,
}: StudentProfileModalProps) {
  if (!student) return null;

  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  const getPerformanceColor = (percentage: number) => {
    if (percentage >= 80) return "text-chart-2";
    if (percentage >= 60) return "text-chart-4";
    return "text-chart-3";
  };

  const getPerformanceLabel = (percentage: number) => {
    if (percentage >= 80) return "Excellent";
    if (percentage >= 60) return "Good";
    return "Needs Improvement";
  };

  return (
    <Dialog open={!!student} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md animate-in fade-in zoom-in duration-300" data-testid="student-profile-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Student Profile
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl font-bold mb-4 shadow-lg">
              {initials}
            </div>
            <h3 className="text-xl font-semibold text-foreground text-center">{student.name}</h3>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Roll Number</p>
                <p className="font-semibold text-foreground" data-testid="text-rollno">{student.rollNo}</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Registration</p>
                <p className="font-semibold text-foreground" data-testid="text-regno">{student.registrationNo}</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  <p className="text-sm font-medium text-foreground">
                    Attendance in {subject}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className={`w-4 h-4 ${getPerformanceColor(attendancePercentage)}`} />
                  <span className={`text-xs font-medium ${getPerformanceColor(attendancePercentage)}`}>
                    {getPerformanceLabel(attendancePercentage)}
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <Progress value={attendancePercentage} className="h-3" />
                <div className="flex items-baseline gap-2">
                  <p className={`text-4xl font-bold ${getPerformanceColor(attendancePercentage)}`} data-testid="text-percentage">
                    {attendancePercentage}%
                  </p>
                  <p className="text-sm text-muted-foreground">attendance rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
