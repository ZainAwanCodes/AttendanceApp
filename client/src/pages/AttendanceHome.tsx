import { useState, useMemo } from "react";
import { format } from "date-fns";
import { studentData, type Subject, type RollNumber } from "@shared/schema";
import SubjectSelector from "@/components/SubjectSelector";
import SearchBar from "@/components/SearchBar";
import StudentCard from "@/components/StudentCard";
import StatsCards from "@/components/StatsCards";
import AttendancePieChart from "@/components/AttendancePieChart";
import StudentProfileModal from "@/components/StudentProfileModal";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { storageUtils } from "@/lib/storage";

export default function AttendanceHome() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const { toast } = useToast();

  const students = useMemo(() => {
    return Object.entries(studentData).map(([rollNo, name]) => ({
      rollNo,
      name,
      registrationNo: `SP24-BSE-${rollNo.slice(-3)}`,
    }));
  }, []);

  const filteredStudents = useMemo(() => {
    if (!searchQuery) return students;
    const query = searchQuery.toLowerCase();
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.rollNo.includes(query)
    );
  }, [students, searchQuery]);

  const stats = useMemo(() => {
    const total = students.length;
    const present = Object.values(attendance).filter(Boolean).length;
    const absent = Object.keys(attendance).length - present;
    return { total, present, absent };
  }, [attendance, students.length]);

  const handleToggleAttendance = (rollNo: string) => {
    setAttendance((prev) => ({
      ...prev,
      [rollNo]: !prev[rollNo],
    }));
  };

  const handleSave = () => {
    if (!selectedSubject) {
      toast({
        title: "No subject selected",
        description: "Please select a subject first",
        variant: "destructive",
      });
      return;
    }

    const today = format(new Date(), "yyyy-MM-dd");
    storageUtils.saveAttendanceRecord({
      date: today,
      subject: selectedSubject,
      attendance: attendance,
    });

    toast({
      title: "Attendance saved",
      description: `Saved attendance for ${selectedSubject} on ${format(new Date(), "PPP")}`,
    });
  };

  const getStudentAttendancePercentage = (rollNo: string) => {
    const records = storageUtils.getAttendanceRecords();
    const studentRecords = records.filter(
      (r) => r.subject === selectedSubject && r.attendance[rollNo] !== undefined
    );
    if (studentRecords.length === 0) return 0;
    const presentCount = studentRecords.filter((r) => r.attendance[rollNo]).length;
    return Math.round((presentCount / studentRecords.length) * 100);
  };

  return (
    <div className="min-h-screen pb-24 px-4 pt-6 max-w-2xl mx-auto" data-testid="page-attendance-home">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Mark Attendance</h1>

      <div className="space-y-6">
        <SubjectSelector
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
        />

        {selectedSubject && (
          <>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            <StatsCards
              total={stats.total}
              present={stats.present}
              absent={stats.absent}
            />

            <AttendancePieChart present={stats.present} absent={stats.absent} />

            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Students</h3>
              {filteredStudents.map((student) => (
                <StudentCard
                  key={student.rollNo}
                  student={student}
                  isPresent={attendance[student.rollNo] || false}
                  onToggle={handleToggleAttendance}
                  onClick={() => setSelectedStudent(student.rollNo)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {selectedSubject && (
        <Button
          className="fixed bottom-20 right-6 rounded-full shadow-lg h-14 w-14"
          size="icon"
          onClick={handleSave}
          data-testid="button-save"
        >
          <Save className="w-5 h-5" />
        </Button>
      )}

      {selectedStudent && selectedSubject && (
        <StudentProfileModal
          student={students.find((s) => s.rollNo === selectedStudent) || null}
          subject={selectedSubject}
          attendancePercentage={getStudentAttendancePercentage(selectedStudent)}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}
