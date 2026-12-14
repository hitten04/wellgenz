import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
const port = 3100;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], { stdio: "ignore" });
try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try { if ((await fetch(origin)).ok) { ready = true; break; } } catch { /* wait for startup */ }
    await setTimeout(100);
  }
  assert(ready, "Production server did not start");
  for (const path of ["/", "/book-a-demo", "/privacy", "/terms", "/robots.txt", "/sitemap.xml", "/images/wellgenz-share-logo-v2.png", "/icon.svg", "/vendor/chatzy/widget.js"]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, `${path} must return 200`);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    // Scripts may only come from this site and Cloudflare Turnstile (SEC-005)
    assert.match(response.headers.get("content-security-policy") || "", /script-src 'self' 'unsafe-inline' https:\/\/challenges\.cloudflare\.com;/);
    const body = path === "/images/wellgenz-share-logo-v2.png" ? new Uint8Array(await response.arrayBuffer()) : await response.text();
    if (path === "/images/wellgenz-share-logo-v2.png") assert.deepEqual(Array.from(body.slice(0, 8)), [137, 80, 78, 71, 13, 10, 26, 10]);
    if (path === "/") {
      assert.equal((body.match(/<h1(?:\s|>)/g) || []).length, 1);
      assert.match(body, /rel="canonical" href="https:\/\/wellgenz.com"/);
      const ids = new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
      const anchors = [...body.matchAll(/href="\/?#([^"]+)"/g)].map(match => match[1]);
      for (const id of anchors) assert(ids.has(id), `Missing anchor ${id}`);
      // Book a demo links may jump straight to the booking form (#book).
      assert((body.match(/href="\/book-a-demo(?:#book)?"/g) || []).length >= 5, "Book a demo links missing");
      assert(!body.includes("app.wellgenz.com"), "Homepage must not link to the admin app");
      assert.match(body, /src="\/vendor\/chatzy\/widget\.js"/, "Chat widget must load from this site");
      assert(!/<script[^>]+src="https?:\/\//.test(body), "No script tag may load from another site");
    }
    if (path === "/book-a-demo") { assert.equal((body.match(/<h1(?:\s|>)/g) || []).length, 1); assert.match(body, /id="demo-name"[^>]*required/); assert.match(body, /hire@wellgenz.com/); assert.match(body, /id="book"/, "Booking form anchor (#book) missing"); }
    if (["/privacy", "/terms"].includes(path)) { assert.match(body, /Draft — not yet effective/); assert.match(body, /name="robots" content="noindex/); }
    console.log(`PASS ${path}`);
  }
  assert.equal((await fetch(`${origin}/nonexistent-page`)).status, 404);
  console.log("PASS 404 route, canonical, anchors, demo links, legal draft metadata and security headers");
} finally { server.kill("SIGTERM"); }
