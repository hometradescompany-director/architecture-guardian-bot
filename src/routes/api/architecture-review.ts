import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/architecture-review")({
  staticData: { sitemap: false },
  server: { handlers: { POST: async ({ request }) => {
    const { handleArchitectureReview } = await import("@/lib/architecture-ai/review-handler.server");
    const { reviewDependencies } = await import("@/lib/architecture-ai/review-gateway.server");
    return handleArchitectureReview(request, reviewDependencies());
  } } },
});