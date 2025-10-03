import { useState } from "react";
import StudentProfileModal from "../StudentProfileModal";
import { Button } from "@/components/ui/button";

export default function StudentProfileModalExample() {
  const [open, setOpen] = useState(false);

  const student = {
    rollNo: "245280" as const,
    name: "Muhammad Talha Iftikhar",
    registrationNo: "SP24-BSE-280",
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Student Profile</Button>
      <StudentProfileModal
        student={open ? student : null}
        subject="DSA"
        attendancePercentage={85}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
