// Worker entry. Phase 0: a small Hono app that serves the customer site's
// static files. Hostname routing (staff site), webhooks, /images/* and the
// cron handler are added in later phases.
import { Hono } from "hono";
import type { AppEnv } from "./env";

const app = new Hono<AppEnv>();

app.get("/api/health", (c) => c.json({ ok: true }));

app.all("/api/*", (c) => c.json({ error: "Not found" }, 404));

// Anything else is a static file (or the SPA's index.html).
app.all("*", (c) => c.env.ASSETS.fetch(c.req.raw));

export default app;
