import { describe, expect, test } from "bun:test";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML } from "../../src/lib/sitemap";

describe("public search discovery boundaries", () => {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const home = createRoute({ getParentRoute: () => root, path: "/", staticData: { sitemap: true } });
  const artifact = createRoute({ getParentRoute: () => root, path: "artifact/$name", staticData: { sitemap: true } });
  const auth = createRoute({ getParentRoute: () => root, path: "auth", staticData: { sitemap: false } });
  const mcp = createRoute({ getParentRoute: () => root, path: "mcp", staticData: { sitemap: false } });
  const privateLayout = createRoute({ getParentRoute: () => root, id: "private", staticData: { sitemap: "exclude-subtree" } });
  const account = createRoute({ getParentRoute: () => privateLayout, path: "account", staticData: { sitemap: true } });
  const router = createRouter({ routeTree: root.addChildren([home, artifact, auth, mcp, privateLayout.addChildren([account])]) });

  test("only discoverable static pages are included", () => {
    expect(sitemapStaticPaths(router)).toEqual(["/"]);
  });
  test("a child cannot override a private subtree", () => {
    expect(isSitemapRouteIncluded(account)).toBe(false);
  });
  test("dynamic public records are matched to their owning route", () => {
    const location = router.buildLocation({ to: "/artifact/$name", params: { name: "system-architect" } });
    expect(sitemapPathForLocation(router, location, artifact.id)).toBe("/artifact/system-architect");
    expect(sitemapPathForLocation(router, location, home.id)).toBeUndefined();
  });
  test("XML uses the public origin, deduplicates and does not invent lastmod", () => {
    const xml = sitemapXML("https://swarm.enterprises", [{ path: "/" }, { path: "/" }]);
    expect(xml.match(/<loc>/g)?.length).toBe(1);
    expect(xml).toContain("<loc>https://swarm.enterprises/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
  test("external and malformed paths are refused", () => {
    for (const path of ["//example.com/private", "/../account", "/artifact/a?secret=x", "/artifact/a#x"]) {
      expect(() => sitemapXML("https://swarm.enterprises", [{ path }])).toThrow();
    }
  });
});