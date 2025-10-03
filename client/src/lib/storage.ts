import { AttendanceRecord } from "@shared/schema";

const STORAGE_KEY = "attendance-records";

export const storageUtils = {
  getAttendanceRecords(): AttendanceRecord[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveAttendanceRecord(record: AttendanceRecord): void {
    const records = this.getAttendanceRecords();
    const existingIndex = records.findIndex(
      (r) => r.date === record.date && r.subject === record.subject
    );

    if (existingIndex >= 0) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  },

  getAttendanceForDate(date: string, subject: string): AttendanceRecord | undefined {
    const records = this.getAttendanceRecords();
    return records.find((r) => r.date === date && r.subject === r.subject);
  },
};
