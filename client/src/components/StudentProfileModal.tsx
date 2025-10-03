import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type Subject } from "@shared/schema";
import { Progress } from "@/components/ui/progress";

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

  return (
    <Dialog open={!!student} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="student-profile-modal">
        <DialogHeader>
          <DialogTitle>Student Profile</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold mb-3">
              {initials}
            </div>
            <h3 className="text-xl font-semibold text-foreground">{student.name}</h3>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-sm text-muted-foreground">Roll Number</p>
                <p className="font-medium text-foreground" data-testid="text-rollno">{student.rollNo}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registration No</p>
                <p className="font-medium text-foreground" data-testid="text-regno">{student.registrationNo}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Attendance in {subject}
              </p>
              <div className="space-y-2">
                <Progress value={attendancePercentage} className="h-2" />
                <p className="text-2xl font-bold text-primary" data-testid="text-percentage">
                  {attendancePercentage}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
