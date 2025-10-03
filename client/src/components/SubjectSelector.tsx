import { subjects, type Subject } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";

interface SubjectSelectorProps {
  selectedSubject: Subject | null;
  onSelectSubject: (subject: Subject) => void;
}

export default function SubjectSelector({
  selectedSubject,
  onSelectSubject,
}: SubjectSelectorProps) {
  return (
    <div className="space-y-3" data-testid="subject-selector">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-muted-foreground" />
        <h2 className="text-lg font-semibold text-foreground">Select Subject</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {subjects.map((subject) => (
          <Badge
            key={subject}
            variant={selectedSubject === subject ? "default" : "outline"}
            className={`cursor-pointer px-4 py-2.5 text-sm transition-all ${
              selectedSubject === subject 
                ? 'shadow-md scale-105' 
                : 'hover-elevate active-elevate-2'
            }`}
            onClick={() => onSelectSubject(subject)}
            data-testid={`subject-${subject}`}
          >
            {subject}
          </Badge>
        ))}
      </div>
    </div>
  );
}
