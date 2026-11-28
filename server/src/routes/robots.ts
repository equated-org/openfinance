import { Hono } from "hono";

// GET /robots.txt — keeps search engines off the endpoints that need a
// credential, so Search Console stops reporting them as 401s. The public
// guides (/setup.md, /skill.md) stay crawlable.
//
// Cloudflare puts its managed "User-agent: * / Allow: /" block ahead of this
// file. Google follows the longest matching rule, so these path rules win
// over that "Allow: /", where a bare "Disallow: /" would lose.
const robots = `User-agent: *
Disallow: /api/
Disallow: /mcp
Disallow: /.well-known/
`;

const robotsRoutes = new Hono();

robotsRoutes.get("/", (c) => c.text(robots));

export default robotsRoutes;
