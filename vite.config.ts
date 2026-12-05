import { fileURLToPath } from 'node:url'
import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    // `@/…` points at src/, matching tsconfig.app.json and components.json (shadcn)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  plugins: [
    // Turns .tsx/JSX into plain JavaScript and enables instant refresh while editing
    react(),
    // Generates only the Tailwind classes the source uses (layout-kit and visual classes)
    tailwindcss(),
    // Runs the dev server inside Cloudflare's real Workers runtime and
    // prepares the build output for `wrangler deploy`
    cloudflare(),
  ],
})
