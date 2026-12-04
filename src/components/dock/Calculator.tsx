import { useEffect, useRef, useState } from "react"
import { GUIDE, TYPING_TIPS, WHERE_LABEL, type GuideEntry } from "@/lib/calcGuide"
import { cn } from "@/lib/utils"
import { Kbd } from "@/components/app/primitives"
import { GraphSkeleton } from "@/components/app/Skeletons"
import { Tex } from "@/components/math/MathRenderer"
import { loadDesmos, sendToGraph } from "./DesmosPanel"

const SAVE_KEY = "desmos.scientific"

/**
 * Desmos scientific calculator (official API v1.9) with an fx-CG100 guide.
 * Input is typed straight into Desmos's math editor, so what you see is
 * typeset LaTeX. Guide rows insert their example into the scientific or the
 * graphing calculator, whichever can evaluate it.
 */
export function Calculator({ visible, degrees }: { visible: boolean; degrees: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const calc = useRef<DesmosScientific | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle")
  const [guide, setGuide] = useState(false)

  useEffect(() => {
    if (!visible || calc.current) return
    let canceled = false
    let frame = 0
    setStatus("loading")
    const create = () => {
      if (canceled || calc.current) return
      const el = host.current
      if (!el || !window.Desmos || el.clientWidth === 0) {
        frame = requestAnimationFrame(create)
        return
      }
      const c = window.Desmos.ScientificCalculator(el, { degreeMode: degrees, invertedColors: true, border: false })
      try {
        const saved = localStorage.getItem(SAVE_KEY)
        if (saved) c.setState(JSON.parse(saved))
      } catch {
        // A stale or corrupt save just starts a fresh sheet.
      }
      c.observeEvent("change", () => {
        try {
          localStorage.setItem(SAVE_KEY, JSON.stringify(c.getState()))
        } catch {
          // Storage full or blocked: the sheet still works, it just won't persist.
        }
      })
      calc.current = c
      setStatus("ready")
    }
    loadDesmos()
      .then(create)
      .catch(() => !canceled && setStatus("failed"))
    return () => {
      canceled = true
      cancelAnimationFrame(frame)
    }
  }, [visible, degrees])

  useEffect(() => {
    const el = host.current
    if (!el) return
    const ro = new ResizeObserver(() => calc.current?.resize())
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const insert = (e: GuideEntry) => {
    if (e.where === "graph") return sendToGraph(e.latex)
    const c = calc.current
    if (!c) return
    const state = c.getState()
    // Stable ids: clicking a row twice replaces it instead of redefining a variable.
    const ids = new Set(e.latex.map((latex) => `guide:${latex}`))
    state.expressions.list = [...state.expressions.list.filter((x) => !ids.has(x.id)), ...e.latex.map((latex) => ({ id: `guide:${latex}`, latex }))]
    c.setState(state)
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-line px-3">
        <span className="truncate text-[13px] text-ink-faint">Type maths as you would write it: / makes a fraction, ^ a power</span>
        <button
          type="button"
          onClick={() => setGuide((g) => !g)}
          aria-expanded={guide}
          aria-controls="calc-guide"
          className={cn(
            "inline-flex h-7 shrink-0 items-center rounded-md border border-line px-2.5 text-[13px] font-medium transition-colors",
            guide ? "bg-ink text-surface" : "text-ink hover:bg-raised",
          )}
        >
          {guide ? "Hide guide" : "Guide"}
        </button>
      </div>
      <div className="relative min-h-[340px] flex-1">
        <div ref={host} className="absolute inset-0" aria-label="Desmos scientific calculator" />
        {status === "loading" ? <GraphSkeleton /> : null}
        {status === "failed" ? (
          <div className="absolute inset-0 grid place-items-center p-6 text-center text-[13px] text-ink-faint">Desmos could not be reached. Check your connection, then close and reopen the panel.</div>
        ) : null}
      </div>
      {guide ? (
        <section id="calc-guide" aria-label="Calculator guide" className="min-h-[140px] shrink basis-[42%] overflow-y-auto border-t border-line bg-surface px-3 pb-4 pt-3">
          <p className="text-[13px] leading-snug text-ink-faint">
            Click a row to put the example in the calculator, then change the numbers. Rows marked Graph open in the Desmos graphing calculator, which also does calculus, lists and distributions.
          </p>
          {GUIDE.map((section) => (
            <div key={section.title} className="mt-4">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-faint">{section.title}</h3>
              <ul className="mt-1.5 divide-y divide-line border-y border-line">
                {section.entries.map((e) => (
                  <li key={e.task}>
                    <button
                      type="button"
                      onClick={() => insert(e)}
                      disabled={e.where === "calc" && status !== "ready"}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-1 py-2 text-left hover:bg-raised disabled:opacity-60"
                    >
                      <span className="min-w-0">
                        <span className="block text-[14px] font-medium text-ink">{e.task}</span>
                        <span className="block truncate text-[12px] text-ink-faint">fx-CG100: {e.cg}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-[12px] text-ink-faint">
                        {e.keys ? <Kbd>{e.keys}</Kbd> : null}
                        <span className={cn("rounded-md px-1.5 py-0.5", e.where === "graph" ? "bg-raised text-ink" : "text-ink-faint")}>{WHERE_LABEL[e.where]}</span>
                      </span>
                      <span className="col-span-2 flex flex-wrap gap-x-4 gap-y-1 overflow-x-auto text-[15px] text-ink">
                        {e.latex.map((l) => (
                          <Tex key={l} tex={l} />
                        ))}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-faint">Typing shortcuts</h3>
            <dl className="mt-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[13px]">
              {TYPING_TIPS.map((t) => (
                <div key={t.keys} className="contents">
                  <dt>
                    <Kbd>{t.keys}</Kbd>
                  </dt>
                  <dd className="text-ink-faint">{t.does}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
    </div>
  )
}
