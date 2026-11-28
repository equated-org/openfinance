import { describe, it, expect } from "vitest";
import { Hono } from "hono";
import robotsRoutes from "./robots";

const app = new Hono();
app.route("/robots.txt", robotsRoutes);

describe("GET /robots.txt", () => {
  it("keeps crawlers off authenticated endpoints but not the guides", async () => {
    const res = await app.request("/robots.txt");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toMatch(/^text\/plain/);
    const body = await res.text();
    expect(body).toContain("User-agent: *");
    expect(body).toContain("Disallow: /api/");
    expect(body).toContain("Disallow: /mcp");
    expect(body).not.toMatch(/^Disallow: \/$/m);
    expect(body).not.toContain("setup.md");
  });
});
