import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Brain, Shield, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Advanced AI analyzes your symptoms to predict potential diseases with confidence scores.",
  },
  {
    icon: Shield,
    title: "Precaution Guidance",
    description: "Get recommended precautions and safety measures for predicted conditions.",
  },
  {
    icon: Clock,
    title: "Prediction History",
    description: "Track your past predictions and monitor your health patterns over time.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-background" />
        <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-56 w-56 rounded-full bg-medical-blue/5 blur-3xl" />

        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm text-accent-foreground">
              <div className="h-2 w-2 rounded-full bg-primary pulse-dot" />
              AI-Powered Health Analysis
            </div>

            <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-foreground md:text-6xl">
              AI Disease{" "}
              <span className="bg-gradient-to-r from-primary to-medical-blue bg-clip-text text-transparent">
                Prediction
              </span>{" "}
              System
            </h1>

            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Enter your symptoms and let our AI analyze potential diseases with confidence scores 
              and recommended precautions. Early detection saves lives.
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/predict">
                <Button variant="hero" size="lg" className="gap-2">
                  Start Prediction
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">
                  Learn How It Works
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold text-foreground">How It Works</h2>
          <p className="mt-3 text-muted-foreground">Three simple steps to get your health prediction</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full shadow-card border-border hover:shadow-elevated transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-20">
        <Card className="gradient-hero overflow-hidden border-0">
          <CardContent className="flex flex-col items-center p-10 text-center">
            <Activity className="mb-4 h-10 w-10 text-primary-foreground/80" />
            <h3 className="mb-3 font-display text-2xl font-bold text-primary-foreground">
              Ready to Check Your Health?
            </h3>
            <p className="mb-6 max-w-md text-primary-foreground/80">
              Our AI system is ready to analyze your symptoms and provide insights.
            </p>
            <Link to="/predict">
              <Button variant="secondary" size="lg" className="font-display font-semibold">
                Get Started Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 MediPredict — AI Disease Prediction System</p>
          <p className="mt-1">This tool is for informational purposes only. Always consult a medical professional.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
