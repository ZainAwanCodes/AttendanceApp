import { useState, useMemo } from "react";
import { format } from "date-fns";
import { subjects, studentData, type Subject, type RollNumber } from "@shared/schema";
import { Calendar as CalendarIcon, FileText, Filter } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import HeroMetrics from "@/components/HeroMetrics";
import EmptyState from "@/components/EmptyState";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { storageUtils } from "@/lib/storage";

export default function AttendanceHistory() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const records = storageUtils.getAttendanceRecords();

  const filteredRecord = useMemo(() => {
    if (!selectedSubject || !selectedDate) return null;
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    return records.find((r) => r.date === dateStr && r.subject === selectedSubject);
  }, [selectedSubject, selectedDate, records]);

  const stats = useMemo(() => {
    if (!filteredRecord) return { present: 0, absent: 0, total: 0, percentage: 0 };
    const attendance = Object.values(filteredRecord.attendance);
    const present = attendance.filter(Boolean).length;
    const total = attendance.length;
    const absent = total - present;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
    return { present, absent, total, percentage };
  }, [filteredRecord]);

  return (
    <div className="min-h-screen bg-background" data-testid="page-attendance-history">
      <AppHeader title="Attendance History" />
      
      <div className="max-w-7xl mx-auto px-4 py-6 pb-24 space-y-8">
        <div className="sticky top-20 z-30 bg-background/95 backdrop-blur-sm py-4 -mx-4 px-4 border-b border-border">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Subject</label>
              <Select
                value={selectedSubject || undefined}
                onValueChange={(value) => setSelectedSubject(value as Subject)}
              >
                <SelectTrigger data-testid="select-subject" className="h-11">
                  <SelectValue placeholder="Choose a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-11 justify-start text-left"
                    data-testid="button-date-picker"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>

        {filteredRecord ? (
          <>
            <HeroMetrics
              total={stats.total}
              present={stats.present}
              absent={stats.absent}
              percentage={stats.percentage}
            />

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-xl font-semibold text-foreground">Student Records</h3>
              </div>

              <div className="grid gap-3">
                {Object.entries(filteredRecord.attendance).map(([rollNo, isPresent]) => (
                  <Card key={rollNo} className="p-4 hover-elevate transition-all">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold flex-shrink-0">
                          {(studentData[rollNo as RollNumber] || "U").split(" ").map(n => n[0]).slice(0, 2).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {studentData[rollNo as RollNumber] || "Unknown Student"}
                          </p>
                          <p className="text-sm text-muted-foreground">Roll No: {rollNo}</p>
                        </div>
                      </div>
                      <Badge 
                        variant={isPresent ? "default" : "destructive"}
                        className="px-4 py-1"
                      >
                        {isPresent ? "Present" : "Absent"}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            icon={CalendarIcon}
            title={selectedSubject && selectedDate ? "No records found" : "Select filters"}
            description={
              selectedSubject && selectedDate
                ? "No attendance record found for the selected date and subject"
                : "Please select a subject and date to view attendance history"
            }
          />
        )}
      </div>
    </div>
  );
}
