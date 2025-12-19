/*
  # ML Pipeline Builder Database Schema

  1. New Tables
    - `datasets`
      - `id` (uuid, primary key)
      - `name` (text) - Original filename
      - `rows` (integer) - Number of rows
      - `columns` (integer) - Number of columns
      - `column_names` (jsonb) - Array of column names
      - `data` (jsonb) - The actual dataset data
      - `created_at` (timestamptz)
      
    - `pipelines`
      - `id` (uuid, primary key)
      - `dataset_id` (uuid, foreign key)
      - `name` (text) - Pipeline name
      - `preprocessing` (jsonb) - Preprocessing steps applied
      - `split_ratio` (numeric) - Train/test split ratio
      - `model_type` (text) - Selected model type
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      
    - `results`
      - `id` (uuid, primary key)
      - `pipeline_id` (uuid, foreign key)
      - `accuracy` (numeric) - Model accuracy
      - `metrics` (jsonb) - Additional metrics
      - `predictions` (jsonb) - Sample predictions
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public access for demo purposes (no authentication required)
*/

CREATE TABLE IF NOT EXISTS datasets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rows integer NOT NULL,
  columns integer NOT NULL,
  column_names jsonb NOT NULL,
  data jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pipelines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dataset_id uuid REFERENCES datasets(id) ON DELETE CASCADE,
  name text NOT NULL,
  preprocessing jsonb DEFAULT '{}'::jsonb,
  split_ratio numeric DEFAULT 0.7,
  model_type text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pipeline_id uuid REFERENCES pipelines(id) ON DELETE CASCADE,
  accuracy numeric,
  metrics jsonb DEFAULT '{}'::jsonb,
  predictions jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE datasets ENABLE ROW LEVEL SECURITY;
ALTER TABLE pipelines ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to datasets"
  ON datasets FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to datasets"
  ON datasets FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to pipelines"
  ON pipelines FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to pipelines"
  ON pipelines FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update to pipelines"
  ON pipelines FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public read access to results"
  ON results FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to results"
  ON results FOR INSERT
  TO anon
  WITH CHECK (true);