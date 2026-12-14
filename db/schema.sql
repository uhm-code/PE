-- Atelier Ronde — enquiry storage (target schema)
--
-- NOT YET EXERCISED: no PostgreSQL server was available in the build
-- environment, so this migration has not been applied or tested. It records
-- the intended production schema; the shipped build persists to
-- data/enquiries.jsonl (see src/lib/store.ts) with the same field names.

BEGIN;

CREATE TABLE enquiry_status (
  code        text PRIMARY KEY,
  label       text NOT NULL
);

INSERT INTO enquiry_status (code, label) VALUES
  ('new',       'New'),
  ('read',      'Read'),
  ('replied',   'Replied'),
  ('archived',  'Archived');

CREATE TABLE enquiry (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reference      text NOT NULL UNIQUE,
  received_at    timestamptz NOT NULL DEFAULT now(),
  name           text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
  email          text NOT NULL CHECK (position('@' IN email) > 1),
  organisation   text NOT NULL DEFAULT '' CHECK (char_length(organisation) <= 120),
  locale         text NOT NULL DEFAULT 'fr' CHECK (locale IN ('fr', 'en', 'es')),
  project_type   text NOT NULL,
  budget         text,
  message        text NOT NULL CHECK (char_length(message) BETWEEN 20 AND 2000),
  consent_at     timestamptz NOT NULL DEFAULT now(),
  status_code    text NOT NULL DEFAULT 'new' REFERENCES enquiry_status (code),
  user_agent     text NOT NULL DEFAULT '' CHECK (char_length(user_agent) <= 300),
  ip_hash        bytea NOT NULL,
  CONSTRAINT enquiry_email_shape CHECK (email = lower(email))
);

COMMENT ON COLUMN enquiry.locale IS
  'Language the enquiry was written in: fr (default), en or es.';

COMMENT ON COLUMN enquiry.ip_hash IS
  'SHA-256 of the client IP with a server-side pepper; the raw IP is never stored.';
COMMENT ON COLUMN enquiry.reference IS
  'Public identifier shown to the sender, e.g. RND-20260101-4F2A.';

CREATE INDEX enquiry_received_at_idx ON enquiry (received_at DESC);
CREATE INDEX enquiry_status_idx ON enquiry (status_code) WHERE status_code = 'new';

COMMIT;
