-- Setup database table untuk PDF Storage
-- Jalankan SQL ini di Vercel Postgres Dashboard

CREATE TABLE IF NOT EXISTS pdfs (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_size INTEGER NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  r2_key VARCHAR(255) UNIQUE NOT NULL
);

-- Create index untuk search yang lebih cepat
CREATE INDEX IF NOT EXISTS idx_original_name ON pdfs(original_name);
CREATE INDEX IF NOT EXISTS idx_uploaded_at ON pdfs(uploaded_at DESC);
