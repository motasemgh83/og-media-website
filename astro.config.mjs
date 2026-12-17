// @ts-check
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import { preloadBooking } from "./scripts/preload.mjs"
import { missingForLaunch, site } from "./src/config/site.ts"

// A live build with missing essentials would publish broken booking links. Stop it here instead.
const missing = site.live ? missingForLaunch() : []
if (missing.length) throw new Error(`لا يمكن نشر الموقع بعد. ينقص في الملف src/config/site.ts: ${missing.join("، ")}`)

// https://astro.build/config
export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  devToolbar: { enabled: false },
  build: { inlineStylesheets: "auto" },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes("/404"),
      i18n: { defaultLocale: "ar", locales: { ar: "ar", en: "en" } },
    }),
    preloadBooking(),
  ],
})
