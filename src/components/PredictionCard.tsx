import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

interface PredictionResult {
  disease: string;
  confidence: number;
  description: string;
  precautions: string[];
}

interface PredictionCardProps {
  result: PredictionResult;
  index: number;
}

const PredictionCard = ({ result, index }: PredictionCardProps) => {
  const confidenceColor =
    result.confidence >= 0.7
      ? "text-medical-green"
      : result.confidence >= 0.4
      ? "text-medical-amber"
      : "text-destructive";

  const confidenceBg =
    result.confidence >= 0.7
      ? "bg-medical-green/10"
      : result.confidence >= 0.4
      ? "bg-medical-amber/10"
      : "bg-destructive/10";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.4 }}
    >
      <Card className="shadow-card border-border overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Stethoscope className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="font-display text-lg">{result.disease}</CardTitle>
            </div>
            <Badge className={`${confidenceBg} ${confidenceColor} border-0 font-display font-semibold`}>
              {Math.round(result.confidence * 100)}%
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">{result.description}</p>

          {result.precautions.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Recommended Precautions
              </div>
              <ul className="space-y-1.5 pl-6">
                {result.precautions.map((p, i) => (
                  <li key={i} className="text-sm text-muted-foreground list-disc">{p}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-lg bg-accent p-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-medical-amber" />
            <p className="text-xs text-muted-foreground">
              This is an AI-based prediction and should not replace professional medical advice.
              Please consult a healthcare provider for accurate diagnosis.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PredictionCard;
export type { PredictionResult };
