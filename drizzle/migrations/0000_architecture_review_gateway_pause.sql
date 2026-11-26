CREATE TABLE public.architecture_review_gateway_state (
  id text PRIMARY KEY CHECK (id = 'architecture-review'),
  status_code integer NOT NULL CHECK (status_code IN (402,403)),
  reason text NOT NULL CHECK (reason IN ('credits','workspace_policy','provider_denial')),
  safe_message text NOT NULL,
  blocked_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.architecture_review_gateway_state TO service_role;
ALTER TABLE public.architecture_review_gateway_state ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.architecture_review_gateway_state IS 'Server-only durable AI pause state. No proposals or assessment text. Clear only after restoring gateway access and an explicit owner action.';