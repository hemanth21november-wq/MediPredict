
-- Create predictions history table (no auth required for simplicity)
CREATE TABLE public.predictions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  symptoms TEXT[] NOT NULL,
  predicted_disease TEXT NOT NULL,
  confidence NUMERIC NOT NULL,
  precautions TEXT[],
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert and read predictions
CREATE POLICY "Anyone can insert predictions" ON public.predictions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view predictions" ON public.predictions FOR SELECT USING (true);
