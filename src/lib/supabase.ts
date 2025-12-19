import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Dataset {
  id: string;
  name: string;
  rows: number;
  columns: number;
  column_names: string[];
  data: Record<string, unknown>[];
  created_at: string;
}

export interface Pipeline {
  id: string;
  dataset_id: string;
  name: string;
  preprocessing: {
    standardization?: boolean;
    normalization?: boolean;
  };
  split_ratio: number;
  model_type: string | null;
  created_at: string;
  updated_at: string;
}

export interface Result {
  id: string;
  pipeline_id: string;
  accuracy: number;
  metrics: Record<string, unknown>;
  predictions: unknown[];
  created_at: string;
}
