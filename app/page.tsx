import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Compass,
  Target,
  Eye,
  LineChart,
  ShieldCheck,
  Sparkles,
  Store,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AgentTerminal } from '@/components/agent-terminal'
import { Reveal } from '@/components/reveal'

const pillars = [
  {
    icon: Eye,
    title: 'Vision',
    body: 'A Ghana where every small business — from a Makola market stall to a tech startup in Accra — has an AI co-pilot that understands its language, context, and constraints.',
  },
  {
    icon: Target,
    title: 'Mission',
    body: 'To research, build, and openly share AI systems that raise the productivity, resilience, and earnings of Ghanaian small businesses, while keeping the technology affordable and trustworthy.',
  },
  {
    icon: Compass,
    title: 'Goals',
    body: 'Ship practical agentic tools, publish peer-reviewed research grounded in local data, and train a new generation of Ghanaian AI researchers and founders.',
  },
]

const goals = [
  'Deploy agentic AI assistants that work over WhatsApp and low-bandwidth networks.',
  'Build open datasets of Ghanaian commerce, language, and informal-sector activity.',
  'Reduce the cost of business intelligence for SMEs by an order of magnitude.',
  'Publish reproducible research and release models under open licenses.',
]

const news = [
  {
    title: 'Ghana launches AI strategy, with vision for AI-powered society',
    summary:
      'President John Dramani Mahama has launched Ghana’s first National Artificial Intelligence Strategy in Accra, setting out a vision for Ghana to become a leading African AI hub with a AI-powered society by 2035...',
    image: '/AI1.webp',
    url: 'https://www.africaainews.com/p/ghana-launches-national-ai-strategy?utm_source=chatgpt.com',
  },
  {
    title: 'AI Proves Worth for Ghana SMEs, Adoption Lags Behind',
    summary:
      'Fewer than one in ten Ghanaian small businesses use artificial intelligence (AI), a new study finds, even as those that do report measurable gains in efficiency and planning...',
    image: '/AI2.webp',
    url: 'https://www.newsghana.com.gh/ai-proves-worth-for-ghana-smes-adoption-lags-behind/?utm_source=chatgpt.com',
  },
  {
    title: 'Google Expands Digital Skills And AI Initiatives In Ghana',
    summary:
      'Google has reinforced its commitment to Ghana’s digital transformation agenda, highlighting investments in digital skills development...',
    image: '/ggle.jpg',
    url: 'https://cioafrica.co/google-expands-digital-skills-and-ai-initiatives-in-ghana/',
  },
  {
    title: 'Using AI Agents to Collaborate with Human Workers',
    summary:
      'Since the advent of agentic AI, many vendors have promised that the technology will lead to greater collaboration...',
    image: '/AI5.png',
    url: 'https://aibusiness.com/agentic-ai/using-agents-collaborate-with-human-workers',
  },
]

const focus = [
  {
    icon: Bot,
    title: 'Agentic AI for SMEs',
    body: 'Autonomous assistants that handle business workflow from start to end.',
  },
  {
    icon: LineChart,
    title: 'Intelligent lead generation and sales prediction',
    body: 'Identify, qualify, and prioritize high-value leads by analyzing customer data and predicting sales opportunities in real time.',
  },
  {
    icon: Store,
    title: 'Conversational commerce',
    body: 'Local-language chat agents that sell, support, and upsell on the channels Ghanaians already use.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible & affordable AI',
    body: 'Privacy-preserving, low-cost systems designed for trust in the informal economy.',
  },
]

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              AI that works for Ghana&apos;s{' '}
              <span className="text-primary">small businesses.</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              We are a research group turning frontier AI into practical tools for the entrepreneurs that power Ghana&apos;s
              economy — and we&apos;re building agentic systems that act on
              their behalf.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
  <Link href="/research">
    <Button className="cursor-pointer" size="lg">
      Explore our research
      <ArrowRight className="size-4" />
    </Button>
  </Link>
{/*}
  <Link href="/products">
    <Button className="cursor-pointer" size="lg" variant="outline">
      See the products
    </Button>
  </Link>
*/}
</div>
          </div>

          <div className="relative">
            <AgentTerminal />
          </div>
        </div>
      </section>


      {/* Vision / Mission / Goals */}
      <section id="mission" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Why we exist
          </p>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Research with a clear purpose
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="group h-full rounded-2xl border border-border bg-card/50 p-7 transition-colors hover:border-primary/50">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <p.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 rounded-2xl border border-border bg-secondary/20 p-7 lg:p-10">
          <h3 className="font-heading text-lg font-semibold">Our goals, concretely</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {goals.map((g) => (
              <li key={g} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Background image parallax section */}
      <section
        className="relative h-[50vh] bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/shop.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </section>

      {/* News Updates */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Industry news
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              AI in the business machine
            </h2>
            <p className="mt-3 text-muted-foreground">
              Global developments at the intersection of AI, business, and the
              frontier economies where we work.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5">
            {news.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5 rounded-2xl border border-border bg-background/60 p-5 transition-colors hover:border-primary/50 sm:gap-6 sm:p-6"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-28">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-lg font-semibold group-hover:text-primary">
                        {item.title}
                      </h3>
                      <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Robot Pilot Manager */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          {/* Row 1 — bot image + speech bubble */}
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <Reveal className="shrink-0">
              <a href="https://smartbi-five.vercel.app/"
              target="_blank"
              rel="noopener noreferrer">
                <div className="relative size-32 overflow-hidden sm:size-44">
                  <Image
                    src="/bot1.png"
                    alt="AI Pilot Manager"
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
              </a>
            </Reveal>
            <div className="flex-1">
              <Reveal>
                <a
                  className="relative inline-block rounded-2xl bg-primary/10 px-5 py-4 text-sm leading-relaxed text-foreground transition-colors hover:bg-primary/20 sm:px-6 sm:py-5 sm:text-base"
                >
                  <p className="font-medium">
                    &ldquo;I am the pilot manager for Eke Perfect Services,
                    click me let&rsquo;s talk.&rdquo;
                  </p>
                </a>
              </Reveal>
            </div>
          </div>

          {/* Row 2 — text on left, pilot1 image on right */}
          <div className="mt-16 flex items-center justify-end gap-8 sm:gap-12">
            <div className="max-w-md">
              <Reveal>
                <p className="text-lg leading-relaxed text-foreground sm:text-xl">
                  Your next frontier could be a copilot.{' '}
                  <Link
                    href="/stars#transform-business"
                    className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
                  >
                    check these out
                    <ArrowRight className="size-4" />
                  </Link>
                </p>
              </Reveal>
            </div>
            <Reveal className="shrink-0">
              <a href="/copilots">
                <div className="relative h-64 w-64 overflow-hidden sm:h-80 sm:w-80">
                  <Image
                    src="/pilot1.jpg"
                    alt="Meet our pilots"
                    fill
                    className="object-cover object-right rounded-br-full rounded-tl-full"
                  />
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Research focus
              </p>
              <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Where we&apos;re pushing the boundary
              </h2>
            </div>
            <Link href="/research">
            <Button variant="ghost" className="text-primary">
              Full research agenda
              <ArrowRight className="size-4" />
              </Button>
              </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {focus.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-background/60 p-6 transition-colors hover:border-primary/50">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {f.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-card/50 px-6 py-14 text-center sm:px-12">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Partner with a research group building AI for the real economy
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
              We collaborate with SMEs, funders, universities, and policymakers.
              Read the whitepaper or reach out to work with us.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/whitepaper">
  <Button size="lg">Read the whitepaper</Button>
</Link>

<Link href="/contact">
  <Button size="lg" variant="outline">
    Get in touch
  </Button>
</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
