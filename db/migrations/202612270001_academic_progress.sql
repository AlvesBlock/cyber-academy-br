-- Staged only: copy to netlify/database/migrations when provisioning is approved.
CREATE TABLE IF NOT EXISTS academic_progress (
  uid text PRIMARY KEY,
  snapshot jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
