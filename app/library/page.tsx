'use client';

import Image from 'next/image';
import Reveal from '@/components/reveal';
import { BookMarked, ArrowUpRight, Sparkles } from 'lucide-react';

interface LibraryItem {
  title: string;
  author?: string;
  type: string;
  cover: string;
  href: string;
  available: boolean;
}

// ============================================================
// EDITABLE LIBRARY DATA
// Add new books below. For each item set:
//   - title:   The book / document title
//   - author:  The author (optional)
//   - type:    e.g. 'Book' | 'Thesis' | 'Article' | 'Whitepaper'
//   - cover:   Path to the cover image in /public
//   - href:    External link (set to '#' if not ready yet)
//   - available: true = active link, false = "Coming soon" placeholder
// ============================================================
const libraryItems: LibraryItem[] = [
  {
    title: 'On the Opportunities and Risks of Foundation Models',
    type: 'Thesis',
    cover: '/GAB.png',
    href: 'https://arxiv.org/pdf/2108.07258.pdf',
    available: true,
  },
  {
    title: 'Ghana AI Practitioners’ Guide',
    author: 'GIZ & Heritors Lab',
    type: 'Practitioners’ guide',
    cover: '/GAI.png',
    href: 'https://www.bmz-digital.global/wp-content/uploads/2025/10/GhanaArtificialIntelligencePractitionersGuide.pdf',
    available: true,
  },
  {
    title: 'Ghana National AI Strategy',
    author: 'Ghana Mininstry of Communication',
    type: 'Official government publication',
    cover: '/GAC.png',
    href: 'https://www.africadataprotection.org/Ghana-AI-Strat.pdf',
    available: true,
  },
  {
    title: '11 Secret ways to Earn Money with AI',
    author: 'Autogpt.net',
    type: 'Article',
    cover: '/vb.png',
    href: 'https://autogpt.net/wp-content/uploads/2023/07/11-Secret-Ways-to-Earn-Money-With-AI-ChatGPT-and-MidJourney.pdf',
    available: true,
  },
  {
    title: 'AI adoption by small and medium‑sized enterprises',
    type: 'Discussion Paper',
    cover: '/va.png',
    href: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/ai-adoption-by-small-and-medium-sized-enterprises_9c48eae6/426399c1-en.pdf',
    available: true,
  },
  {
    title: 'Agentic AI & The Small Business Imperative',
    type: 'Research Paper',
    cover: '/vc.png',
    href: 'https://uprugg.com/ai/Uprugg-Agentic_AI_for_small_Businesses.pdf',
    available: true,
  },
];

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
              <BookMarked className="size-3.5 text-primary" />
              AI Resource Library
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-heading text-4xl font-bold sm:text-5xl lg:text-6xl">
              The <span className="text-primary">Library</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              A growing collection of books, theses, and articles on artificial
              intelligence — curated for Ghana&apos;s researchers, entrepreneurs,
              and small businesses.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Library Grid */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Collection
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Browse our resources
            </h2>
            <p className="mt-4 text-muted-foreground">
              Click any cover to open the resource. New titles are added
              regularly.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {libraryItems.map((item, i) => (
              <Reveal key={i} delay={(i % 3) * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/50 p-5 transition-colors hover:border-primary/50">
                  {/* Cover */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-border bg-secondary/30">
                    <Image
                      src={item.cover}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Type badge */}
                    <span className="absolute left-3 top-3 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-foreground backdrop-blur">
                      {item.type}
                    </span>

                   

                    {/* Link overlay when available */}
                    {item.available && (
                      <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-opacity duration-300 group-hover:bg-foreground/10 group-hover:opacity-100">
                        <span className="flex items-center gap-1 rounded-full bg-background/90 px-4 py-2 text-sm font-semibold text-foreground shadow-md">
                          <ArrowUpRight className="size-4" />
                          Download
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Meta */}
                  <div className="flex flex-1 flex-col pt-5">
                    <h3 className="font-heading text-lg font-semibold">
                      {item.title}
                    </h3>
                    {item.author && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.author}
                      </p>
                    )}

                    <div className="mt-4">
                      {item.available ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        >
                          Read Resource
                          <ArrowUpRight className="size-4" />
                        </a>
                      ) : (
                        <span className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground">
                          <Sparkles className="size-4" />
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
