'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ArrowRight, Play, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import Link from "next/link"

const reelVideos = [
  { src: '/adi.mp4', label: 'Reel 2' },
  { src: '/kro.mp4', label: 'Reel 1' },
]

function AutoPlayVideoCard({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => undefined)
          } else {
            video.pause()
            video.currentTime = 0
          }
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-border bg-slate-950 shadow-sm">
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        className="aspect-[9/16] w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3">
        <span className="rounded-full border border-white/20 bg-black/30 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-white/80">
          {label}
        </span>
        
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              applied AI products
            </span>
            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Our Projects
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              Building practical AI systems for small businesses, creators, and startup teams that need real-world
              tools, not experiments. Each project is designed to make complex work easier,
              faster, and more commercially useful.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="space-y-24">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[28px] border border-border bg-card/50 p-4 shadow-sm sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
              <div className="relative overflow-hidden rounded-[22px] border border-border bg-muted/30 lg:max-w-[420px] lg:justify-self-start lg:bottom-38 sm:bottom-35">
                <Image
                  src="/bot1.png"
                  alt="Business Intelligence bot dashboard card"
                  width={700}
                  height={400}
                  className="h-[160px] w-full object-cover sm:h-[200px] lg:h-[240px]"
                />
                
              </div>

              <div className="space-y-5">
                <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl text-primary">
                  BI (Business Intelligence) Bot
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Business Intelligence Bot is a RAG-powered analytics assistant built to help SMEs
                  understand their own operations without needing technical expertise. It connects to
                  business data stored in a database and responds to natural-language questions such as
                  sales performance, customer behaviour, product trends, and operational bottlenecks.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Instead of forcing teams into dashboards or SQL queries, the system turns business data
                  into conversational insight. A manager can ask, “Which products sold best last month?”
                  or “Why did revenue drop in the last two quarters?” and receive grounded, explainable
                  answers based on the company’s own records.
                </p>
                <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Connects to internal data sources and retrieves the right records for each prompt.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Provides fast, natural-language summaries for decisions across sales, finance, and ops.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Makes business intelligence more accessible for teams without a data analyst on hand.
                  </li>
                </ul>
                <Button asChild className="mt-2">
  <a href="https://smartbi-five.vercel.app/" target="_blank" rel="noopener noreferrer">
    Explore Project
    <ArrowRight className="size-4" />
  </a>
</Button>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-[28px] border border-border bg-card/50 p-4 shadow-sm sm:p-6 lg:p-8">
              <div className="mb-8 ml-3">
                <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  BrandScenes
                </h2>
              </div>

              <div className="space-y-16">
                <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative overflow-hidden rounded-[22px] border border-border bg-muted/30 lg:max-w-[520px] lg:justify-self-center ">
                    <Image
                      src="/cream1.png"
                      alt="BrandScenes product mockups"
                      width={1200}
                      height={800}
                      className="h-[160px] w-full object-cover sm:h-[200px] lg:h-[240px]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-slate-950/30 p-4 backdrop-blur-sm">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-200">Product mockups</span>
                      
                    </div>
                  </div>

                  <div className="space-y-5">
                    <h3 className="font-heading text-2xl font-bold">Product Mockups</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      Turning products into compelling visuals without the
                      high cost and delay of a full design studio. The model creates polished product
                      shots, packaging concepts, landing page compositions, and campaign-ready visuals that
                      help teams make better decisions when entering the market.
                    </p>
                  </div>
                </div>

                <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {reelVideos.map((video) => (
                      <AutoPlayVideoCard key={video.label} src={video.src} label={video.label} />
                    ))}
                  </div>

                  <div className="space-y-5 ">
                    <h3 className="font-heading text-2xl font-bold">Product Reels</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      Brief video concepts transforming products 
                      into media discovery. With AI storytelling in mind, the model creates clips
                      that spotlight brand personality in formats optimized
                      for reels, ads, and targeted marketing.
                    </p>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      It provides small businesses a faster way to produce quick, high-conversion content that feels
                      native to the platforms people use every day.
                    </p>
                    <a href="https://www.instagram.com/aisb.ig?utm_source=qr&rpxt=NjFsNWo5bThiNmF4" 
                      target="_blank" rel="noopener noreferrer">
                      <Button className="mt-2 border-0 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_8px_25px_rgba(221,42,123,0.35)] hover:brightness-110 cursor-pointer">
                        Explore BrandScenes
                        <ArrowRight className="size-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid items-center gap-8 rounded-[28px] border border-border bg-card/50 p-4 shadow-sm sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
              <div className="relative overflow-hidden rounded-[22px] border border-border bg-muted/30 lg:max-w-[520px] lg:justify-self-center lg:bottom-12 sm:bottom-20">
                <Image
                  src="/pilot1.jpg"
                  alt="ClientHunter sales prospecting tool"
                  width={1200}
                  height={800}
                  className="h-[160px] w-full object-cover sm:h-[200px] lg:h-[240px]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-slate-950/30 p-4 backdrop-blur-sm">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-200">Coming soon</span>
                  
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl text-primary">
                  ClientHunter
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  ClientHunter is an AI prospecting agent built for small
                  businesses that assists with finding clients similar to sales teams operations. It is designed to help identify likely customers, spot new
                  opportunities, and prioritize outreach based on customer buying intents.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  The project is being built as an agentic workflow: it can research prospects, gather
                  signals, summarize potential opportunities, and support outreach drafts while keeping the
                  human salesperson in control. This is still in development and is expected to launch as a
                  future product offering.
                </p>
                
                <Button variant="outline" className="mt-2">
                  Coming soon
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
