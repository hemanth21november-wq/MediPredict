import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Stethoscope } from "lucide-react";
import Header from "@/components/Header";
import SymptomSelector from "@/components/SymptomSelector";
import LoadingPrediction from "@/components/LoadingPrediction";
import PredictionCard, { type PredictionResult } from "@/components/PredictionCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { motion } from "framer-motion";

const PredictPage = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PredictionResult[] | null>(null);

  const handleToggle = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const handleRemove = (symptom: string) => {
    setSelectedSymptoms((prev) => prev.filter((s) => s !== symptom));
  };

  const handleAddCustom = () => {
    const trimmed = customSymptom.trim();
    if (trimmed && !selectedSymptoms.includes(trimmed)) {
      setSelectedSymptoms((prev) => [...prev, trimmed]);
      setCustomSymptom("");
    }
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0) {
      toast.error("Please select at least one symptom");
      return;
    }

    setLoading(true);
    setResults(null);

    try {
      const { data, error } = await supabase.functions.invoke("predict-disease", {
        body: { symptoms: selectedSymptoms },
      });

      if (error) throw error;

      if (data?.predictions) {
        setResults(data.predictions);

        // Save top prediction to history
        const top = data.predictions[0];
        if (top) {
          await supabase.from("predictions").insert({
            symptoms: selectedSymptoms,
            predicted_disease: top.disease,
            confidence: top.confidence,
            precautions: top.precautions,
            description: top.description,
          });
        }
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold text-foreground">Symptom Analysis</h1>
            <p className="mt-2 text-muted-foreground">Select your symptoms below for AI-powered disease prediction</p>
          </div>

          <Card className="mb-8 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display">
                <Stethoscope className="h-5 w-5 text-primary" />
                Enter Your Symptoms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Custom symptom input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Type a custom symptom..."
                  value={customSymptom}
                  onChange={(e) => setCustomSymptom(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddCustom()}
                  className="flex-1"
                />
                <Button variant="outline" size="icon" onClick={handleAddCustom}>
                  <Search className="h-4 w-4" />
                </Button>
              </div>

              <SymptomSelector selected={selectedSymptoms} onToggle={handleToggle} onRemove={handleRemove} />

              <Button
                variant="hero"
                size="lg"
                className="w-full"
                onClick={handlePredict}
                disabled={loading || selectedSymptoms.length === 0}
              >
                {loading ? "Analyzing..." : "Predict Disease"}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {loading && <LoadingPrediction />}

          {results && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-foreground">Prediction Results</h2>
              {results.map((result, i) => (
                <PredictionCard key={i} result={result} index={i} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PredictPage;
