import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react"
import { WhatsappIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { site } from "@/config/site"
import type { Lang, SectorId, ServiceId } from "@/data/types"
import { fill, ui } from "@/data/ui"
import { message, nextDays, slots, whatsappLink, whenText, type Named } from "@/lib/booking"
import { clearChoice, setChoice, type Choice } from "@/lib/choice"
import { base } from "@/lib/routes"
import { useChoice, usePicked } from "@/lib/use-choice"

const noop = () => () => {}
const now = () => performance.now()

type Step = "sector" | "service" | "when"
type Props = {
  lang: Lang
  sectors: Named[]
  services: Named[]
  sector?: SectorId
  service?: ServiceId
  /** The question's heading level: h2 right under the page title, h3 inside a section. */
  level?: "h2" | "h3"
}

export function Booking({ lang, sectors, services, sector, service, level: H = "h3" }: Props) {
  const b = ui[lang].book
  const saved = useChoice()
  const pickedSector = usePicked("sector")
  const pickedService = usePicked("service")
  // Opening a page about one service or one business is not a choice. It is suggested here, and saved with the first tap.
  const c: Choice = { ...saved, ...(service && !pickedService && { service }), ...(sector && !pickedSector && { sector }) }
  if (c.sector !== saved.sector && c.liked?.kind === "idea") delete c.liked
  const [editing, setEditing] = useState<Step | null>(null)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const question = useRef<HTMLHeadingElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const nameId = useId()
  const times = useMemo(() => slots(lang), [lang])

  // Dates belong to the visitor's today, so they are worked out in the browser, not at build time.
  const inBrowser = useSyncExternalStore(noop, () => true, () => false)
  const days = useMemo(() => (inBrowser ? nextDays(lang) : []), [inBrowser, lang])

  // Back from WhatsApp, the first thing in view is what is left to do.
  useEffect(() => {
    if (!sent) return
    question.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: "start" })
  }, [sent])

  const shop = sectors.find((s) => s.id === c.sector)
  const name = services.find((s) => s.id === c.service)?.name
  const want = c.service === "help" ? b.notSureText : name
  const when = whenText(c, lang)
  const filled = [shop, want, when].filter(Boolean).length
  const step: Step | null = editing ?? (!shop ? "sector" : !want ? "service" : !when ? "when" : null)
  const text = filled === 3 ? message(c, lang, shop!.name, want!) : ""

  const answers: { id: Step; value?: string; label: string }[] = [
    { id: "sector", value: shop?.name, label: b.q1 },
    { id: "service", value: c.service === "help" ? b.notSure : name, label: b.q2 },
    { id: "when", value: when, label: b.q3 },
  ]

  const toTop = (focus: boolean) =>
    requestAnimationFrame(() => {
      // The button that was pressed is gone, so keyboard and screen reader users continue at the next question.
      if (focus) question.current?.focus({ preventScroll: true })
      // On a phone the next buttons can land under the fold. Bring them up.
      panel.current?.scrollIntoView({ block: "nearest" })
    })

  // The next question appears under the same finger. A double tap must not answer it.
  const moved = useRef(0)
  const choose = (patch: Partial<Choice>, stay = false) => {
    if (now() - moved.current < 400) return
    if (!stay) moved.current = now()
    setChoice({ sector: c.sector, service: c.service, ...patch })
    if (!stay) setEditing(null)
    toTop(!stay)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const bubble = (
    <p className="max-w-[30rem] rounded-3xl rounded-ss-md bg-secondary px-6 py-4 whitespace-pre-line leading-[1.85]">{text}</p>
  )

  if (sent)
    return (
      <div ref={panel} role="status" className="scroll-my-24">
        <H ref={question} tabIndex={-1} className="h3 outline-none">
          {b.doneTitle}
        </H>
        <p className="mt-1 mb-6 text-muted-foreground">{b.doneText}</p>
        {bubble}
        <p className="mt-8 text-muted-foreground">{b.noOpen}</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <Button variant="line" size="small" onClick={copy}>
            {copied ? b.copied : b.copy}
          </Button>
          <a className={buttonVariants({ variant: "line", size: "small" })} href={whatsappLink(text)} target="_blank" rel="noopener">
            {b.send}
          </a>
          <Button
            variant="ghost"
            size="small"
            onClick={() => {
              clearChoice()
              setSent(false)
            }}
          >
            {b.again}
          </Button>
        </div>
      </div>
    )

  return (
    <div ref={panel} className="@container scroll-my-6 lg:min-h-[400px]">
      {/* How far along, and what has been answered. Tapping an answer changes it. */}
      <div className="grid grid-cols-3 gap-2.5 @md:gap-4">
        {answers.map((a) => (
          <div key={a.id}>
            <div className="h-[3px] overflow-hidden rounded-full bg-border">
              <div className={`h-full origin-right bg-primary transition-transform duration-500 ltr:origin-left ${a.value ? "" : "scale-x-0"}`} />
            </div>
            {a.value ? (
              <button type="button" onClick={() => setEditing(a.id)} aria-label={`${a.value}. ${fill(b.change, { x: a.label })}`} className="min-h-11 w-full pt-2 text-start text-(length:--t5) leading-snug first-letter:uppercase underline decoration-input underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary">
                {a.value}
              </button>
            ) : (
              <div className="min-h-11" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <H ref={question} tabIndex={-1} className="h3 outline-none">
          {step === "sector" && b.q1}
          {step === "service" && b.q2}
          {step === "when" && b.q3}
          {!step && b.ready}
        </H>
        {step && <span className="text-(length:--t5) whitespace-nowrap text-muted-foreground">{fill(b.progress, { n: answers.findIndex((a) => a.id === step) + 1 })}</span>}
      </div>

      {step === "sector" && (
        <div className="mt-5 grid grid-cols-2 gap-2.5 @min-[22.5rem]:grid-cols-3">
          {sectors.map((s) => (
            <Option key={s.id} on={c.sector === s.id} onClick={() => choose({ sector: s.id as SectorId })} className="flex-col items-stretch gap-2">
              {/* The same file the top of the home page uses, so it is already here. */}
              <img src={`${base}photos/${s.id}-s.webp`} srcSet={`${base}photos/${s.id}-xs.webp 400w, ${base}photos/${s.id}-s.webp 800w`} sizes="170px" alt="" width={800} height={640} loading="lazy" className="aspect-[3/2] w-full rounded-xl object-cover" />
              <span className="px-1 pb-1 text-(length:--t5) @md:text-(length:--t4)">{s.name}</span>
            </Option>
          ))}
        </div>
      )}

      {step === "service" && (
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {services.map((s) => (
            <Option key={s.id} on={c.service === s.id} onClick={() => choose({ service: s.id as ServiceId })} className="min-h-16 px-4 @md:px-5">
              {s.name}
            </Option>
          ))}
          <Option on={c.service === "help"} onClick={() => choose({ service: "help" })} className="min-h-16 px-4 @md:px-5 col-span-2">
            {b.notSure}
          </Option>
        </div>
      )}

      {step === "when" && (
        <>
          <div className="mt-5 grid grid-cols-3 gap-2.5 @md:grid-cols-4">
            {days.map((d) => (
              <Option key={d.id} on={c.day === d.id} onClick={() => choose({ day: d.id, slot: undefined }, true)} className="flex-col items-start gap-0 px-3 py-3 @max-[19rem]:px-2 @md:px-4">
                <span className="text-(length:--t5) @md:text-(length:--t4)">{d.weekday}</span>
                <Small>{d.date}</Small>
              </Option>
            ))}
            <Option on={c.day === "any"} onClick={() => choose({ day: "any", slot: undefined })} className="px-3 py-3 text-(length:--t5) @max-md:col-span-3 @md:col-span-2 @md:px-4 @md:text-(length:--t4)">
              {b.anytime}
            </Option>
          </div>
          {c.day && c.day !== "any" && (
            <div className="mt-7">
              <p>{b.q3b}</p>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {times.map((t) => (
                  <Option key={t.id} on={c.slot === t.id} onClick={() => choose({ slot: t.id })} className="flex-col items-start gap-0 px-3 py-3 @max-[19rem]:px-2 @md:px-4">
                    <span className="block first-letter:uppercase">{t.name}</span>
                    <Small>{t.hours}</Small>
                  </Option>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {!step && (
        <div className="mt-5">
          {bubble}
          {c.liked && (
            <button type="button" onClick={() => setChoice({ liked: undefined })} className="mt-2 min-h-11 px-1 text-(length:--t5) text-muted-foreground underline decoration-input underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary">
              {b.forget}: {c.liked.title}
            </button>
          )}
          <div className="mt-6 max-w-[30rem]">
            <Label htmlFor={nameId} className="text-(length:--t5) font-normal text-muted-foreground">
              {b.optional}
            </Label>
            <Input id={nameId} autoComplete="organization" maxLength={80} defaultValue={c.name ?? ""} onChange={(e) => setChoice({ name: e.target.value })} className="mt-2.5 h-14 rounded-2xl bg-transparent px-5 text-(length:--t4) md:text-(length:--t4)" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a className={buttonVariants({ variant: "book", size: "hero", className: "@max-md:w-full" })} href={whatsappLink(text)} target="_blank" rel="noopener" onClick={() => setTimeout(() => setSent(true), 400)}>
              <HugeiconsIcon icon={WhatsappIcon} className="size-6" aria-hidden="true" />
              {b.send}
            </a>
            <p className="text-(length:--t5) text-muted-foreground">{b.free}</p>
          </div>
          <p className="mt-4 text-(length:--t5) text-muted-foreground">{b.privacy}</p>
          {!site.whatsapp && !site.live && <p className="mt-5 max-w-[34rem] text-(length:--t5) text-muted-foreground">{b.draftNote}</p>}
        </div>
      )}
    </div>
  )
}

function Option({ on, onClick, className = "", children }: { on: boolean; onClick: () => void; className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex items-center gap-4 rounded-[var(--round)] border border-border p-2 text-start leading-snug transition-colors duration-200 hover:border-foreground active:bg-secondary aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-primary ${className}`}
    >
      {children}
    </button>
  )
}

const Small = ({ children }: { children: React.ReactNode }) => (
  <bdi dir="ltr" className="text-(length:--t5) whitespace-nowrap opacity-75">
    {children}
  </bdi>
)
