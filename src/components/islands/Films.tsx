import { useEffect, useEffectEvent, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Button, buttonVariants } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Lang, SectorId } from "@/data/types"
import { ui } from "@/data/ui"
import { getChoice, setChoice } from "@/lib/choice"
import { leaveLayer, openLayer } from "@/lib/layer"
import { base } from "@/lib/routes"
import { cn } from "@/lib/utils"

export type FilmCard = { slug: string; title: string; line: string; url: string; for: SectorId[] }

/** Opened on purpose in a new tab or window: leave the link alone. */
const plain = (e: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; button: number }) => e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches

export function Films({ lang, films }: { lang: Lang; films: FilmCard[] }) {
  const w = ui[lang].work
  const [open, setOpen] = useState<FilmCard | null>(null)
  const [last, setLast] = useState<FilmCard | null>(null)
  const show = open ?? last
  const opener = useRef<HTMLAnchorElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const shut = useRef<ReturnType<typeof openLayer>>(null)
  const close = (then?: () => void) => {
    setOpen(null)
    shut.current?.(then)
  }

  // Back can bring this page from memory exactly as it was left. The film must not be open in it.
  useEffect(() => {
    const leave = () => {
      shut.current = null
      setOpen(null)
    }
    addEventListener("pagehide", leave)
    return () => removeEventListener("pagehide", leave)
  }, [])

  const start = (f: FilmCard, from: HTMLAnchorElement) => {
    opener.current = from
    // Phones allow sound only for a film started inside the tap itself.
    flushSync(() => {
      setOpen(f)
      setLast(f)
    })
    void film.current?.play().catch(() => {})
    shut.current = openLayer(() => setOpen(null))
  }

  // A link anywhere on the page can open one of these films here. Without this script it leads to the film's own page.
  const tap = useEffectEvent((e: MouseEvent) => {
    const from = (e.target as Element).closest<HTMLAnchorElement>("a[data-film]")
    const f = films.find((x) => x.slug === from?.dataset.film)
    if (!from || !f || plain(e)) return
    e.preventDefault()
    start(f, from)
  })
  useEffect(() => {
    const on = (e: MouseEvent) => tap(e)
    document.addEventListener("click", on)
    return () => document.removeEventListener("click", on)
  }, [])

  return (
    <>
      <ul className="films">
        {films.map((f) => (
          <li key={f.slug}>
            <a
              href={f.url}
              className="film"
              onPointerEnter={(e) => {
                const v = e.currentTarget.querySelector("video")
                if (e.pointerType !== "mouse" || !v || still()) return
                v.currentTime = 0
                void v.play().catch(() => {})
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") e.currentTarget.querySelector("video")?.pause()
              }}
              onClick={(e) => {
                if (plain(e)) return
                e.preventDefault()
                start(f, e.currentTarget)
              }}
            >
              <span className="frame">
                {/* A poster attribute always loads at once. A lazy picture under the video waits until it is needed. */}
                <img src={`${base}films/${f.slug}.webp`} srcSet={`${base}films/${f.slug}-s.webp 540w, ${base}films/${f.slug}.webp 864w`} sizes="(max-width: 759px) min(62vw, 280px), (max-width: 999px) 30vw, 300px" alt="" width={864} height={1536} loading="lazy" decoding="async" />
                <video src={`${base}films/${f.slug}-loop.mp4`} muted loop playsInline preload="none" onPlaying={(e) => (e.currentTarget.dataset.on = "")} onPause={(e) => delete e.currentTarget.dataset.on} tabIndex={-1} aria-hidden="true" width={540} height={960} />
                <span className="play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <span className="name">{f.title}</span>
              <span className="line">{f.line}</span>
            </a>
          </li>
        ))}
      </ul>

      <Dialog open={Boolean(open)} onOpenChange={(o) => !o && close()}>
        <DialogContent
          dir={lang === "ar" ? "rtl" : "ltr"}
          closeLabel={w.close}
          finalFocus={opener}
          className={cn(
            // Phones: the whole screen, like a reel. Larger screens: the film beside its words.
            "h-svh w-screen max-w-none grid-cols-1 grid-rows-[minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-none bg-background p-0 text-base ring-0 sm:max-w-none md:h-[min(92svh,800px)] md:w-max md:max-w-[94vw] md:grid-cols-[auto_minmax(280px,380px)] md:grid-rows-1 md:rounded-[28px]",
            "[&_[data-slot=dialog-close]]:top-3 [&_[data-slot=dialog-close]]:z-10 [&_[data-slot=dialog-close]]:size-12 [&_[data-slot=dialog-close]]:bg-background max-md:[&_[data-slot=dialog-close]]:shadow-md"
          )}
        >
          {show && (
            <>
              <video ref={film} key={show.slug} src={`${base}films/${show.slug}.mp4`} poster={`${base}films/${show.slug}.webp`} controls autoPlay playsInline className="size-full min-h-0 bg-foreground object-contain md:aspect-9/16 md:w-auto" />
              <div className="flex flex-col justify-end gap-2 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:gap-3 md:p-9">
                <DialogTitle className="text-(length:--t2) leading-snug font-medium">{show.title}</DialogTitle>
                <DialogDescription className="text-(length:--t4) max-md:hidden md:mb-3">{show.line}</DialogDescription>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
                  <Button
                    variant="book"
                    size="hero"
                    onClick={() => {
                      setChoice({ service: "motion-graphics", liked: { kind: "film", title: show.title }, ...(!getChoice().sector && show.for.length === 1 && { sector: show.for[0] }) })
                      close(() => setTimeout(() => document.getElementById("book")?.scrollIntoView(), 180))
                    }}
                  >
                    {w.like}
                  </Button>
                  <a href={show.url} onClick={(e) => leaveLayer(e.nativeEvent, show.url)} className={cn(buttonVariants({ variant: "ghost", size: "hero" }), "px-5")}>
                    {w.story}
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
