import { useState } from "react";
import SubjectSelector from "../SubjectSelector";
import { Subject } from "@shared/schema";

export default function SubjectSelectorExample() {
  const [selected, setSelected] = useState<Subject | null>("DSA");

  return (
    <div className="p-6">
      <SubjectSelector
        selectedSubject={selected}
        onSelectSubject={(subject) => {
          setSelected(subject);
          console.log("Selected subject:", subject);
        }}
      />
    </div>
  );
}
