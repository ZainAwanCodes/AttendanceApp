import { useState, useMemo } from "react";
import { format } from "date-fns";
import { subjects, studentData, type Subject, type RollNumber } from "@shared/schema";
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
import { CalendarIcon } from "lucide-react";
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
    if (!filteredRecord) return { present: 0, absent: 0, total: 0 };
    const attendance = Object.values(filteredRecord.attendance);
    const present = attendance.filter(Boolean).length;
    const total = attendance.length;
    const absent = total - present;
    return { present, absent, total };
  }, [filteredRecord]);

  return (
    <div className="min-h-screen pb-24 px-4 pt-6 max-w-2xl mx-auto" data-testid="page-attendance-history">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Attendance History</h1>

      <div className="space-y-6">
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Select Subject</label>
          <Select
            value={selectedSubject || undefined}
            onValueChange={(value) => setSelectedSubject(value as Subject)}
          >
            <SelectTrigger data-testid="select-subject">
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

        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Select Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left"
                data-testid="button-date-picker"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {filteredRecord ? (
          <>
            <Card className="p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-chart-2">{stats.present}</p>
                  <p className="text-sm text-muted-foreground">Present</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-chart-3">{stats.absent}</p>
                  <p className="text-sm text-muted-foreground">Absent</p>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Student Status</h3>
              {Object.entries(filteredRecord.attendance).map(([rollNo, isPresent]) => (
                <Card key={rollNo} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">
                        {studentData[rollNo as RollNumber] || "Unknown Student"}
                      </p>
                      <p className="text-sm text-muted-foreground">Roll No: {rollNo}</p>
                    </div>
                    <Badge variant={isPresent ? "default" : "destructive"}>
                      {isPresent ? "Present" : "Absent"}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">
              {selectedSubject && selectedDate
                ? "No attendance record found for selected date and subject"
                : "Please select a subject and date to view attendance history"}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
