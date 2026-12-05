// Phase 0: customer site only (index.html). The staff entry (staff/index.html)
// and the PWA plugin are added in Phase 2.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
});
