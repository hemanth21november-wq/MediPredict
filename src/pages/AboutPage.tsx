import { Card, CardContent } from "@/components/ui/card";
import { Brain, Database, Shield, Stethoscope } from "lucide-react";
import Header from "@/components/Header";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Stethoscope,
    title: "1. Symptom Input",
    description: "You select or type your symptoms from a comprehensive list of common medical symptoms.",
  },
  {
    icon: Brain,
    title: "2. AI Analysis",
    description: "Our AI model analyzes your symptom combination against a trained dataset of symptom-disease correlations using advanced natural language understanding.",
  },
  {
    icon: Database,
    title: "3. Disease Prediction",
    description: "The model returns the most likely diseases with confidence scores based on symptom pattern matching and medical knowledge.",
  },
  {
    icon: Shield,
    title: "4. Precautions & Guidance",
    description: "For each predicted condition, you receive recommended precautions and a reminder to consult healthcare professionals.",
  },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <h1 className="font-display text-3xl font-bold text-foreground">About MediPredict</h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Understanding how our AI disease prediction system works
            </p>
          </motion.div>

          <div className="space-y-6 mb-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="shadow-card">
                  <CardContent className="flex gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="shadow-card border-medical-amber/20 bg-medical-amber/5">
            <CardContent className="p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">⚠️ Important Disclaimer</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                MediPredict is designed as an informational tool only. It is not a substitute for professional medical advice,
                diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any
                questions you may have regarding a medical condition. Never disregard professional medical advice or delay in
                seeking it because of something you have read or predicted by this system.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
