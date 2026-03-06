import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Stethoscope } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import { motion } from "framer-motion";
import { format } from "date-fns";

interface PredictionHistory {
  id: string;
  symptoms: string[];
  predicted_disease: string;
  confidence: number;
  precautions: string[] | null;
  description: string | null;
  created_at: string;
}

const HistoryPage = () => {
  const [history, setHistory] = useState<PredictionHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const { data } = await supabase
        .from("predictions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);
      setHistory((data as PredictionHistory[]) || []);
      setLoading(false);
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold text-foreground">Prediction History</h1>
            <p className="mt-2 text-muted-foreground">Your past symptom analyses and predictions</p>
          </div>

          {loading ? (
            <div className="text-center py-12 text-muted-foreground">Loading history...</div>
          ) : history.length === 0 ? (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <Clock className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                <p className="font-display text-lg text-muted-foreground">No predictions yet</p>
                <p className="mt-1 text-sm text-muted-foreground">Start by analyzing your symptoms</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {history.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="shadow-card">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 font-display text-base">
                          <Stethoscope className="h-4 w-4 text-primary" />
                          {item.predicted_disease}
                        </CardTitle>
                        <Badge variant="outline" className="text-xs text-muted-foreground">
                          {Math.round(item.confidence * 100)}% confidence
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {item.symptoms.map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(item.created_at), "MMM d, yyyy · h:mm a")}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
