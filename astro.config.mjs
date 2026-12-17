// @ts-check
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import { preloadBooking } from "./scripts/preload.mjs"
import { missingForLaunch, site } from "./src/config/site.ts"

// A live build with missing essentials would publish broken booking links. Stop it here instead.
const missing = site.live ? missingForLaunch() : []
if (missing.length)
  throw new Error(
    `لا يمكن نشر الموقع بعد. ينقص في الملف src/config/site.ts: ${missing.join("، ")}`
  )

// GitHub tells the build where the site will live (.github/workflows/publish.yml). Until the domain is
// connected, that is a folder on github.io. With the domain, or on your own computer, there is no folder.
const { PAGES_ORIGIN, PAGES_FOLDER } = process.env

// https://astro.build/config
export default defineConfig({
  site: PAGES_FOLDER ? PAGES_ORIGIN : site.url,
  base: PAGES_FOLDER || "/",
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
