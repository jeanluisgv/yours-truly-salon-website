# src/server/

The Cloudflare Worker, built with Hono. `index.ts` is the entry point: it routes requests by hostname and runs the cron handler. `env.ts` types the bindings (D1, R2, secrets). `images.ts` serves product images from R2 at `GET /images/*` with caching.
