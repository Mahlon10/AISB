'use client'

import { useEffect, useRef, useState } from 'react'

type Line = { kind: 'prompt' | 'think' | 'tool' | 'out'; text: string }

const SCRIPT: Line[] = [
  { kind: 'prompt', text: 'analyze last month sales for "Euma Collections"' },
  { kind: 'think', text: 'reading 1,204 mobile-money transactions…' },
  { kind: 'out', text: 'Sales up 18% MoM. Shoes category driving 62% of revenue.' },
  { kind: 'think', text: 'detecting low-stock risk before festive season…' },
  { kind: 'out', text: 'Reorder drafted. Projected stockout avoided: GHS 9,400.' },
  { kind: 'out', text: 'WhatsApp summary sent to owner. ✓' },
]

const PALETTE: Record<Line['kind'], string> = {
  prompt: 'text-accent',
  think: 'text-muted-foreground',
  tool: 'text-primary',
  out: 'text-foreground',
}

const LABEL: Record<Line['kind'], string> = {
  prompt: 'you',
  think: 'agent',
  tool: 'tool',
  out: 'result',
}

export function AgentTerminal() {
  const [done, setDone] = useState<Line[]>([])
  const [typed, setTyped] = useState('')
  const [idx, setIdx] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (idx >= SCRIPT.length) {
      const restart = setTimeout(() => {
        setDone([])
        setTyped('')
        setIdx(0)
      }, 4200)
      return () => clearTimeout(restart)
    }
    const current = SCRIPT[idx]
    let char = 0
    const speed = current.kind === 'prompt' ? 28 : 14
    const timer = setInterval(() => {
      char += 1
      setTyped(current.text.slice(0, char))
      if (char >= current.text.length) {
        clearInterval(timer)
        setTimeout(() => {
          setDone((d) => [...d, current])
          setTyped('')
          setIdx((i) => i + 1)
        }, current.kind === 'out' ? 520 : 280)
      }
    }, speed)
    return () => clearInterval(timer)
  }, [idx])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [done, typed])

  const active = idx < SCRIPT.length ? SCRIPT[idx] : null

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/70 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-border/70 bg-secondary/40 px-4 py-3">
        <span className="size-3 rounded-full bg-destructive/70" />
        <span className="size-3 rounded-full bg-accent/70" />
        <span className="size-3 rounded-full bg-primary/70" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          aisb-agent — live demo
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-primary opacity-75 [animation:pulse-ring_1.8s_ease-out_infinite]" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          running
        </span>
      </div>

      <div
        ref={scroller}
        className="h-72 space-y-2 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:h-80"
      >
        {done.map((line, i) => (
          <Row key={i} line={line} />
        ))}
        {active && (
          <Row line={{ ...active, text: typed }} caret />
        )}
      </div>
    </div>
  )
}

function Row({ line, caret }: { line: Line; caret?: boolean }) {
  return (
    <div className="flex gap-3">
      <span className="w-14 shrink-0 select-none text-right font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
        {LABEL[line.kind]}
      </span>
      <p className={PALETTE[line.kind]}>
        {line.kind === 'tool' && <span className="text-muted-foreground">$ </span>}
        {line.text}
        {caret && (
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary align-middle [animation:blink_1s_step-end_infinite]" />
        )}
      </p>
    </div>
  )
}
