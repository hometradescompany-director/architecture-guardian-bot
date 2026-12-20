---
name: dns-link-layer
description: Link several Lovable apps under one umbrella domain with one subdomain per app, safely and verifiably. Use when asked to "link DNS", "layer domains", put apps on subdomains, connect custom domains across projects, or audit where each published app lives. Inventory first, keep existing primaries, connect through each project with a per-app approval card, and verify DNS, TLS, redirects and build before calling anything live.
---

# DNS Link Layer

## 1. Inventory (read-only)
- List every target app: project ID, publish status, current custom domains, which is primary, and any domain stuck awaiting DNS.
- Flag unpublished apps (they must be published, and any paused database resumed, before a domain can serve) and split routing (e.g. root on one project, www on another).

## 2. Who manages DNS — not just whose nameservers
- Nameserver identity and registrar (WHOIS/RDAP) do NOT tell you who can edit the zone. A domain registered at Name.com can still be Lovable-managed.
- Confirm management through Lovable (the project's domain-connect / domain status) before concluding records must be added manually at a registrar. Only fall back to manual registrar instructions when Lovable confirms it does not manage the zone.

## 3. Detect conflicts
- Existing subdomains or records on the umbrella domain, apps already holding a primary, split root/www, unpublished apps, domains awaiting DNS. Report each; change none without approval.

## 4. One umbrella domain, one subdomain per app
- The user picks the umbrella domain. Propose short, stable labels (e.g. atlas., hub., foundry.). Existing domains stay connected and unchanged.

## 5. Connect per app, with a per-app approval gate
- Route: ask each project's agent to connect its subdomain; the agent raises a domain-connect card; forward each card to the user. Never approve on the user's behalf. Browser automation of Lovable settings is blocked; do not attempt it.
- Run one pilot first and wait until it is fully live (HTTPS 200) before sending the rest.
- Connecting a domain makes it primary by default. For any app that already has a primary, instruct the agent explicitly: "add as an additional domain and keep the existing primary." Apps without a primary may take the new subdomain as primary — state this to the user.
- Do not publish as part of domain work unless the user asks.

## 6. Verify before saying "live"
For every subdomain, from outside Lovable:
- DNS: `dig +short A <host>` (and AAAA) matches the records Lovable reported.
- TLS/HTTP: `curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}' https://<host>`. `000`/421 means certificate or ownership still setting up — wait and recheck (schedule a recheck ~45 min out rather than polling).
- Redirects: subdomains added to apps with an existing primary should 301 to that primary; others should serve 200.
- Build: check each project's build status after its domain run; a domain run can coincide with a failing build. Report it even if the agent's summary sounds successful.
- Also report any unrequested changes a project agent made during the run (e.g. package updates).

## 7. Report
A table per subdomain: app, DNS, HTTPS status, redirect target, primary. List open items (unpublished apps, split routing) separately. Nothing is "done" until step 6 passes.
