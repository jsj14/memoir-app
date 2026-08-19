-- Run this once in your Vercel Postgres (Neon) query console
-- Dashboard -> your project -> Storage -> the Postgres database -> "Query" tab

CREATE TABLE IF NOT EXISTS answers (
  chapter_id    INT NOT NULL,
  q_index       INT NOT NULL,
  question_text TEXT,
  answer_text   TEXT,
  audio_url     TEXT,
  updated_at    TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (chapter_id, q_index)
);
