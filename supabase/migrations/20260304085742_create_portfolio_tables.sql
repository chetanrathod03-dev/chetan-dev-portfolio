/*
  # Create portfolio tables

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `message` (text)
      - `created_at` (timestamptz)
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `tech_stack` (jsonb)
      - `github_url` (text)
      - `created_at` (timestamptz)
    - `skills`
      - `id` (uuid, primary key)
      - `category` (text)
      - `name` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Allow public read access for projects and skills
    - Allow public insert for contact submissions
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  tech_stack jsonb DEFAULT '[]'::jsonb,
  github_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert contact submissions"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read skills"
  ON skills FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO projects (title, description, tech_stack, github_url) VALUES
  (
    'AI Meme / Caption Generator',
    'Intelligent system that creates funny and relevant captions for memes. Users can provide topics, keywords, or images, and the system automatically generates contextual captions using Python and machine learning.',
    '["Python", "Machine Learning", "AI", "Web Interface"]'::jsonb,
    '#'
  ),
  (
    'CoinMarket Analysis',
    'Cryptocurrency market analysis platform with interactive dashboards. Integrates real-time crypto data from CoinGecko and CoinMarketCap. Features portfolio tracking, price alerts, and sentiment analysis.',
    '["Python", "Django", "Streamlit", "PostgreSQL", "Plotly"]'::jsonb,
    '#'
  ),
  (
    'Stock Price Prediction System',
    'Full-stack stock prediction system using machine learning and deep learning models. Includes interactive dashboards for time-series analysis and secure APIs for real-time stock data, watchlists, and trading features.',
    '["Flask", "Django REST", "TensorFlow", "MySQL", "ML Models"]'::jsonb,
    '#'
  );

INSERT INTO skills (category, name) VALUES
  ('Backend Development', 'Python'),
  ('Backend Development', 'Django'),
  ('Backend Development', 'Django REST Framework'),
  ('Backend Development', 'FastAPI'),
  ('Backend Development', 'REST APIs'),
  ('Databases', 'MySQL'),
  ('Databases', 'PostgreSQL'),
  ('Databases', 'Redis'),
  ('Machine Learning', 'Pandas'),
  ('Machine Learning', 'NumPy'),
  ('Machine Learning', 'Scikit-learn'),
  ('Machine Learning', 'Artificial Intelligence'),
  ('DevOps & Tools', 'Git/GitHub'),
  ('DevOps & Tools', 'Docker'),
  ('DevOps & Tools', 'CI/CD'),
  ('DevOps & Tools', 'Linux'),
  ('Frontend', 'HTML'),
  ('Frontend', 'CSS'),
  ('Frontend', 'JavaScript');
