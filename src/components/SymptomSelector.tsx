import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

const COMMON_SYMPTOMS = [
  "Fever", "Headache", "Cough", "Fatigue", "Nausea",
  "Vomiting", "Diarrhea", "Sore Throat", "Runny Nose",
  "Body Aches", "Chills", "Shortness of Breath", "Chest Pain",
  "Dizziness", "Skin Rash", "Joint Pain", "Abdominal Pain",
  "Loss of Appetite", "Weight Loss", "Sweating",
  "Muscle Weakness", "Blurred Vision", "Swollen Lymph Nodes",
  "Back Pain", "Constipation", "Itching", "Yellowing of Eyes",
  "Dark Urine", "Frequent Urination", "Swelling",
];

interface SymptomSelectorProps {
  selected: string[];
  onToggle: (symptom: string) => void;
  onRemove: (symptom: string) => void;
}

const SymptomSelector = ({ selected, onToggle, onRemove }: SymptomSelectorProps) => {
  return (
    <div className="space-y-4">
      {/* Selected symptoms */}
      {selected.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Selected symptoms:</p>
          <div className="flex flex-wrap gap-2">
            {selected.map((s) => (
              <Badge
                key={s}
                className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/80 gap-1 pr-1"
                onClick={() => onRemove(s)}
              >
                {s}
                <X className="h-3 w-3" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Available symptoms */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Click to add symptoms:</p>
        <div className="flex flex-wrap gap-2">
          {COMMON_SYMPTOMS.filter((s) => !selected.includes(s)).map((symptom) => (
            <Badge
              key={symptom}
              variant="outline"
              className="cursor-pointer border-border text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={() => onToggle(symptom)}
            >
              {symptom}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SymptomSelector;
