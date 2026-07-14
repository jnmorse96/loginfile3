import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In local dev, run `vercel dev` (recommended) so /api routes work,
// or point the proxy below at a locally running API server.
export default defineConfig({
  plugins: [react()],
});
