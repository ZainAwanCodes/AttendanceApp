import { useState, useMemo } from "react";
import { format } from "date-fns";
import { studentData, type Subject } from "@shared/schema";
import { BookOpen, Users, Search as SearchIcon } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import HeroMetrics from "@/components/HeroMetrics";
import SubjectSelector from "@/components/SubjectSelector";
import SearchBar from "@/components/SearchBar";
import StudentCard from "@/components/StudentCard";
import AttendancePieChart from "@/components/AttendancePieChart";
import StudentProfileModal from "@/components/StudentProfileModal";
import FloatingActionBar from "@/components/FloatingActionBar";
import EmptyState from "@/components/EmptyState";
import { useToast } from "@/hooks/use-toast";
import { storageUtils } from "@/lib/storage";
import { Card } from "@/components/ui/card";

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
    const percentage = Object.keys(attendance).length > 0 
      ? Math.round((present / Object.keys(attendance).length) * 100)
      : 0;
    return { total, present, absent, percentage };
  }, [attendance, students.length]);

  const handleToggleAttendance = (rollNo: string) => {
    setAttendance((prev) => ({
      ...prev,
      [rollNo]: !prev[rollNo],
    }));
  };

  const handleMarkAllPresent = () => {
    const newAttendance: Record<string, boolean> = {};
    students.forEach(s => {
      newAttendance[s.rollNo] = true;
    });
    setAttendance(newAttendance);
    toast({
      title: "Marked all present",
      description: "All students have been marked as present",
    });
  };

  const handleMarkAllAbsent = () => {
    const newAttendance: Record<string, boolean> = {};
    students.forEach(s => {
      newAttendance[s.rollNo] = false;
    });
    setAttendance(newAttendance);
    toast({
      title: "Marked all absent",
      description: "All students have been marked as absent",
    });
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
    <div className="min-h-screen bg-background" data-testid="page-attendance-home">
      <AppHeader title="Mark Attendance" />
      
      <div className="max-w-7xl mx-auto px-4 py-6 pb-24 space-y-8">
        <div className="sticky top-20 z-30 bg-background/95 backdrop-blur-sm py-4 -mx-4 px-4 border-b border-border">
          <SubjectSelector
            selectedSubject={selectedSubject}
            onSelectSubject={setSelectedSubject}
          />
        </div>

        {selectedSubject ? (
          <>
            <HeroMetrics
              total={stats.total}
              present={stats.present}
              absent={stats.absent}
              percentage={stats.percentage}
            />

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Attendance Overview</h3>
                <AttendancePieChart present={stats.present} absent={stats.absent} />
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Subject</span>
                    <span className="font-semibold text-foreground">{selectedSubject}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Date</span>
                    <span className="font-semibold text-foreground">{format(new Date(), "PPP")}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Marked</span>
                    <span className="font-semibold text-foreground">
                      {Object.keys(attendance).length} / {stats.total}
                    </span>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Students
                </h3>
              </div>
              
              <div className="sticky top-36 z-20 bg-background/95 backdrop-blur-sm py-3">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>

              <div className="grid gap-3">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <StudentCard
                      key={student.rollNo}
                      student={student}
                      isPresent={attendance[student.rollNo] || false}
                      onToggle={handleToggleAttendance}
                      onClick={() => setSelectedStudent(student.rollNo)}
                    />
                  ))
                ) : (
                  <EmptyState
                    icon={SearchIcon}
                    title="No students found"
                    description="Try adjusting your search query"
                  />
                )}
              </div>
            </div>

            <FloatingActionBar
              onSave={handleSave}
              onMarkAllPresent={handleMarkAllPresent}
              onMarkAllAbsent={handleMarkAllAbsent}
              showMarkAllActions={true}
            />
          </>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="Select a subject to begin"
            description="Choose a subject from the list above to start marking attendance"
          />
        )}
      </div>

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
