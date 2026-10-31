import type { Metadata } from 'next'
import { ArrowUpRight, Lightbulb, MessageCircle, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Channel',
  description:
    'Follow our WhatsApp channel for AI opportunities, useful resources, and updates for Ghana’s small business community.',
}

const channelUrl = 'https://whatsapp.com/channel/0029Vb9VNYLBA1f75hQkC52p'

export default function ChannelPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              Stay connected
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-heading text-4xl font-bold sm:text-5xl lg:text-6xl">
              AI opportunities,{' '}
              <span className="text-primary">delivered.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Follow our WhatsApp channel for AI opportunities, practical
              resources, and updates to help you put AI to work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/20 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open our WhatsApp channel for AI opportunities"
              className="group relative block overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl sm:p-10"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/10 blur-3xl transition-colors group-hover:bg-primary/20" />
              <div className="relative">
                <div className="flex items-start justify-between gap-5">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <MessageCircle className="size-7" />
                  </span>
                  <ArrowUpRight className="size-6 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>

                <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  WhatsApp Channel
                </p>
                <h2 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
                  AI Opportunities
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                  Discover opportunities, ideas, and updates at the
                  intersection of AI and small business. Join the channel and
                  keep useful insights close at hand.
                </p>

                <div className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-primary/90">
                  <Lightbulb className="size-4" />
                  Join the channel
                  <ArrowUpRight className="size-4" />
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
