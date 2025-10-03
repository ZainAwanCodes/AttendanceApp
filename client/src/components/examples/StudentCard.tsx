import { useState } from "react";
import StudentCard from "../StudentCard";

export default function StudentCardExample() {
  const [isPresent, setIsPresent] = useState(true);
  
  const student = {
    rollNo: "245280" as const,
    name: "Muhammad Talha Iftikhar",
    registrationNo: "SP24-BSE-280",
  };

  return (
    <div className="p-6 max-w-md">
      <StudentCard
        student={student}
        isPresent={isPresent}
        onToggle={() => {
          setIsPresent(!isPresent);
          console.log("Toggled attendance");
        }}
        onClick={() => console.log("Clicked student card")}
      />
    </div>
  );
}
