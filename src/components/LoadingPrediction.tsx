import { motion } from "framer-motion";

const LoadingPrediction = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-6">
      <div className="relative h-20 w-20">
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner ring */}
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        {/* Pulse center */}
        <motion.div
          className="absolute inset-5 rounded-full bg-primary"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>
      <div className="text-center space-y-2">
        <p className="font-display text-lg font-semibold text-foreground">Analyzing Symptoms</p>
        <p className="text-sm text-muted-foreground">Our AI model is processing your symptoms...</p>
      </div>
      {/* Loading bar */}
      <div className="h-1 w-48 overflow-hidden rounded-full bg-muted">
        <div className="loading-bar h-full w-1/3 rounded-full" />
      </div>
    </div>
  );
};

export default LoadingPrediction;
