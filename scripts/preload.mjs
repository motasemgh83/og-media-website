import { readFile, writeFile } from "node:fs/promises"

/**
 * On the booking page the form is the page. Its scripts load one after another by default,
 * so after the build this lists them all at the top and the browser fetches them together.
 */
export const preloadBooking = () => {
  let base = "/"
  return {
    name: "preload-booking",
    hooks: {
      "astro:config:done": ({ config }) => {
        base = config.base.endsWith("/") ? config.base : `${config.base}/`
      },
      "astro:build:done": async ({ dir }) => {
        for (const page of ["book/index.html", "en/book/index.html"]) {
          const file = new URL(page, dir)
          const html = await readFile(file, "utf8")
          const found = new Set()
          const add = async (url) => {
            if (found.has(url)) return
            found.add(url)
            const code = await readFile(
              new URL(url.slice(base.length), dir),
              "utf8"
            )
            for (const [, next] of code.matchAll(
              /(?:from|import)\s*"\.\/([\w.~-]+\.js)"/g
            ))
              await add(`${base}_astro/${next}`)
          }
          for (const [, url] of html.matchAll(
            /(?:component|renderer)-url="([^"]+)"/g
          ))
            await add(url)
          if (!found.size) throw new Error(`No booking form found in ${page}`)
          await writeFile(
            file,
            html.replace(
              "</head>",
              [...found]
                .map((u) => `<link rel="modulepreload" href="${u}">`)
                .join("") + "</head>"
            )
          )
        }
      },
    },
  }
}
