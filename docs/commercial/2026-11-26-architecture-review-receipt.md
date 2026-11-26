# HTC Hub AI-assisted architecture review

Owner-authorised build, 26 November 2026. No deployment.

## Delivered
- Signed-in `/architecture-review`, linked in the existing navigation. Proposed change, optional supplied search findings, example, streamed assessment, model reasoning summary, Stop, copy and Markdown download.
- Uses Lovable AI Gateway `openai/gpt-6-astra` on Responses, AI SDK 7, low reasoning, encrypted reasoning inclusion, `store:false`, 8,000-token output budget, no retries or artificial abort timer. Credentials and prompts remain server-side.
- Canonical System Architect procedure is read unchanged. The HTC target's Operations, Intelligence, Communication, Strategy and Steward pillars override generic example pillars. No claim of actual HTC repository inspection; existing-functionality suggestions are search candidates and supplied evidence remains unverified.
- Advises on fit, nouns/verbs/events to search, extending versus creating, ownership/read/event/relationship boundaries and risks. It approves no code changes and grants no paid access.
- Raw HTTP streaming route `/api/architecture-review` checks same-origin and validates the bearer with backend auth independently of the page guard. Bounded streamed body read (32 KiB), separate proposal/context limits, strict field validation and no-store responses.
- Private service-only `architecture_review_gateway_state` holds pause status/reason/message only, not proposals, answers or profiles. Migration has service-role grants and RLS with no visitor/user policies. Access/credit denial persists across reloads; every model request checks the record first. No automatic recovery or retry. Restore underlying access then clear this feature's pause record through an explicit trusted owner operation before a fresh user request. No owner reset UI or billing service is invented.
- Paid-only catalog records, private skill custody and MCP authentication/rotation are unchanged. Reviews accept user-entered context, not private catalog records. App does not persist proposals or assessments; gateway request logging remains subject to workspace/platform policies.

## Checks
- Red tests before handler implementation: 3 passed, 6 failed. After implementation and transport/Stop additions: 11 review tests passed.
- `bun test tooling/commerce tooling/evaluation-kit/evaluation-kit.test.ts`: exit 0, 41 passed. Covers authentication rejection, origin, client flags, limits including false Content-Length, durable pause preventing calls, single-call/no-store boundary, terminal transport failures, cancellation signal, split UTF-8 incremental streams, terminal error suppression and existing privacy/licensed archive checks.
- Automatic build/typecheck stream: latest observed build OK. No manually invoked build or typecheck.
- Real signed-in Playwright roundtrip: completed in approximately 21 seconds. Property-maintenance proposal and user-supplied job/event context yielded fit, search candidates, conditional extension, ownership and risks; explicitly stated no source search and unverified evidence. Result downloaded and read back. Signed-out page redirected; unauthenticated endpoint returned 401. No browser runtime errors.
- Mobile 402×874: signed-in form, example, enabled action and no horizontal page overflow verified. Screenshots reviewed.
- Separate mocked transport/Stop browser checks: terminal error clears loading and retains proposal; Stop before response clears loading and retains input, with no additional paid model call. Actual upstream cancellation wiring is unit-tested; a second live cancellation call was not made.
- One real AI call, not repeated. Full Foundry/MCP/Holonata suites not rerun; existing baseline gaps are not claimed repaired.

## Boundaries
- No connected HTC repository or live registry: search advice is not discovery.
- No verified paid entitlement or paid metadata retrieval added.
- No deployment or GitHub branch/PR operations.
- Shaped by the AI SDK Gateway and OpenAI Responses workflows.