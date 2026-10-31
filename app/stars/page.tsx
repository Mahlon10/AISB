"use client"

import "./stars.css"
import Reveal from "@/components/reveal"
import ExpandingCard from "@/components/expandingcard"
import { AgentTerminal } from "@/components/agent-terminal"
import { AnimatedCounter } from "@/components/animated-counter"
import Loader from "@/components/Loader/Loader"
import ImageWall from "@/components/ImageWall"
import FeaturedAdsCarousel from "@/components/FeaturedAdsCarousel"
import {
  Sparkles,
  Bot,
  Search,
  PenTool,
  BarChart3,
  MessageSquare,
  Code,
  Image,
  ArrowRight,
  Star,
  TrendingUp,
  Smartphone,
  Globe,
  Shield,
  Zap,
  Users,
  BookOpen,
Clock,
  DollarSign,
Headset,
  Brain,
  ShieldCheck,
  Workflow,
  TerminalSquare,
  Sparkle,
  Cpu,
} from "lucide-react"

const techCards = [
  { image: "/gp.webp", alt: "GPT", title: "Previewing GPT‑5.6 Sol", link: "https://openai.com/index/previewing-gpt-5-6-sol/", gradient: "from-blue-500/20 to-indigo-500/20", border: "border-blue-500/30" },
  { image: "/gro.jpg", alt: "Grok", title: "Introducing Grok 4.6", link: "https://x.ai/news/grok-4-6", gradient: "from-emerald-500/20 to-teal-500/20", border: "border-emerald-500/30" },
  { image: "/gem.jpg", alt: "Gemini", title: "Introducing Gemini 3.7 Flash", link: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/", gradient: "from-orange-500/20 to-amber-500/20", border: "border-orange-500/30" },]

const agenticTools = [
  { name: "Claude", logo: "C", tagline: "Agentic copilot by Anthropic", desc: "Deploy autonomous Claude agents that handle research, drafting, data analysis, and multi-step workflows — so your team can move from thinking to doing.", link: "https://claude.com/solutions/agents", gradient: "from-orange-500/20 to-amber-500/20", border: "border-orange-500/30", icon: Bot },
  { name: "Lovable", logo: "L", tagline: "Build websites and apps for your business", desc: "Lovable helps small businesses turn ideas into functional websites and applications using AI. Build, customize, and launch digital products faster without needing advanced coding skills.", link: "https://lovable.dev/", gradient: "from-pink-500/20 to-rose-500/20", border: "border-pink-500/30", icon: Search },
  { name: "Zapier Agents", logo: "ZA", tagline: "No-code AI automation", desc: "Build autonomous agents that connect your apps and handle repetitive workflows — from lead routing to follow-ups — without writing code.", link: "https://zapier.com/agents", gradient: "from-yellow-500/20 to-amber-500/20", icon: Zap },
  { name: "Perplexity", logo: "P", tagline: "Agentic research assistant", desc: "Answers questions with cited sources and runs deep research tasks — perfect for market analysis, competitor intel, and business planning.", link: "https://www.perplexity.ai", gradient: "from-pink-500/20 to-rose-500/20", border: "border-pink-500/30", icon: Search },
  { name: "Kimi", logo: "K", tagline: "Kimi with K3", desc: "Kimi AI Agent helps small businesses automate research, analyze documents, generate content, and complete complex tasks with an intelligent AI assistant.", link: "https://www.kimi.com/", gradient: "from-purple-500/20 to-violet-500/20", border: "border-purple-500/30", icon: Code },
  { name: "OpenAI Codex", logo: "OC", tagline: "Autonomous software agent", desc: "An agent that plans, codes, and executes real tasks in your terminal — turning high-level business requests into shipped software.", link: "https://openai.com/codex", gradient: "from-emerald-500/20 to-teal-500/20", border: "border-emerald-500/30", icon: TerminalSquare },
  { name: "Microsoft Copilot", logo: "MC", tagline: "Enterprise productivity agent", desc: "Brings agentic AI into Word, Excel, Teams, and Outlook — automating reports, summarizing meetings, and drafting proposals across your business.", link: "https://www.microsoft.com/microsoft-copilot", gradient: "from-blue-500/20 to-indigo-500/20", border: "border-blue-500/30", icon: Workflow },
  { name: "Slack", logo: "S", tagline: "AI for your team's projects", desc: "Slack AI helps small businesses work smarter by summarizing conversations, finding information instantly, and turning team discussions into actionable insights. Streamline collaboration, reduce time spent searching, and keep your team aligned with AI-powered productivity tools.", link: "https://slack.com/", gradient: "from-slate-500/20 to-zinc-500/20", border: "border-slate-500/30", icon: Cpu },
]

const agenticImageCards = [
  {
    title: "Canva Magic Design",
    tag: "Brand Design",
    image: "/be.jpeg",
    alt: "Canva Magic Design",
    desc: "Generate branded social media posts, flyers, presentations, ads, and marketing materials from Canva's AI technology",
    link: "https://www.canva.com/magic-design/",
    shape: "blob"
  },
  {
    title: "ElevenLabs Avatars",
    tag: "Business Presenters",
    image: "/bg.webp",
    alt: "ElevenLabs Avatars",
    desc: "Bring digital characters to life with realistic AI-generated faces and voices. Create engaging virtual presenters, customer assistants, and marketing videos with lifelike expressions and natural speech.",
    link: "https://elevenlabs.io/avatars",
    shape: "blob"
  },
  {
    title: "Adobe Logo Maker",
    tag: "Business Logo",
    image: "/bf.jpeg",
    alt: "Adobe Logo Maker",
    desc: "Create professional logos quickly with AI-powered design tools. Generate unique brand identities, customize styles, colors, and layouts, and create eye-catching logos that represent your business.",
    link: "https://www.adobe.com/express/create/logo",
    shape: "blob"
  },
  {
    title: "Krea AI",
    tag: "Fashion",
    image: "/bc.jpg",
    alt: "Krea AI",
    desc: "Try on outfits virtually and explore new styles instantly with this free AI clothing changer technology.",
    link: "https://www.krea.ai/apps/edit/change-clothes",
    shape: "blob"
  },
  {
    title: "Planner 5D",
    tag: "Real Estate & Interior Design",
    image: "/bb.jpg",
    alt: "Planner 5D",
    desc: "Visualize spaces with AI-powered 2D and 3D home design tools. Create realistic floor plans, furnish properties virtually, and transform ideas into immersive interior designs that help clients imagine their future spaces.",
    link: "https://planner5d.com/",
    shape: "blob"
  },
  {
    title: "Runway",
    tag: "Videography",
    image: "/ba.jpg",
    alt: "Runway",
    desc: "Create professional-quality videos for your brand with AI-powered generation, editing, and visual effects tools.",
    link: "https://runway.com/campaign/speed-to-value",
    shape: "blob"
  },
]

const tools = [
  {
    title: "Google Flow",
    image: "/flow.jpg",
    alt: "Google Flow",
    description:
      "Google Flow empowers small businesses with AI tools to create free high-quality images, generate professional videos, and access a growing library of creative tools. Transform your marketing ideas into stunning content for campaigns, products, and customer engagement all in one AI-powered workspace.",
    link: "https://labs.google/fx/tools/flow"
  },
  {
    title: "Magnific",
    image: "/magnific1.png",
    alt: "Magnific",
    description:
      "Magnific (formerly Freepik AI) helps small businesses create and enhance visual content with powerful AI image generation, editing, and upscaling tools. Turn ordinary images into high-resolution, professional visuals for branding, marketing campaigns, product showcases, and digital content.",
    link: "https://www.magnific.com/app"
  },
  {
    title: "Adobe Firefly",
    image: "/fly.webp",
    alt: "Adobe Firefly",
    description:
      "Adobe Firefly helps small businesses create professional marketing content with AI-powered image generation, creative editing, and visual enhancement tools. Design branded graphics, product visuals, social media assets, and promotional materials faster with Adobe’s creative AI technology.",
    link: "https://firefly.adobe.com/"
  },
]

const trends = [
  {
    icon: Clock,
    title: "Save Time Everyday",
    desc: "AI automates repetitive tasks like data entry, scheduling, and drafting messages — freeing you to focus on what matters most.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: DollarSign,
    title: "Cut Costs",
    desc: "Reduce the need for extra staff and expensive tools. AI handles the workload of a full team at a fraction of the cost.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: TrendingUp,
    title: "Grow Sales Faster",
    desc: "AI helps you target the right customers, personalize offers, and boost conversion — turning more leads into paying clients.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Headset,
    title: "Never Miss a Customer",
    desc: "AI chatbots answer questions and take orders 24/7, capturing sales even while you sleep or serve other customers.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Brain,
    title: "Smarter Decisions",
    desc: "Analyze sales, stock, and customer feedback instantly so you can make confident, data-driven choices for your business.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Avoid Costly Mistakes",
    desc: "AI reviews contracts, forecasts cash flow, and flags risks early — protecting your business from expensive errors.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: Zap,
    title: "Move Faster Than Competitors",
    desc: "Launch campaigns, respond to trends, and deliver offers in minutes — staying ahead of bigger businesses that are slower to act.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: Users,
    title: "Scale Without a Big Team",
    desc: "AI acts as a virtual assistant handling marketing, support, and admin, so you can grow without the overhead of hiring.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
]

export default function StarsPage() {
  return (
    <main className="relative min-h-screen">
      {/* Fixed Star Background */}
      <div className="stars-background">
        <div id="stars" />
        <div id="stars2" />
        <div id="stars3" />
      </div>

      {/* Scrollable Content */}
      <div className="content">
        <div className="scroll-content">
          <div className="relative flex items-center justify-center pt-12">
                  <Loader />
                </div>
          {/* ===== HERO ===== */}
          <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
            <div className="max-w-4xl ">           
              <Reveal delay={150}>
<h1 className="animate-gradient-shift mb-40 bg-gradient-to-r from-white via-blue-200 to-green-300 bg-clip-text text-5xl font-bold leading-tight text-transparent md:text-7xl font-orbitron">
                  Discover AI Tools for
                  <br />
                  <span className="text-white">Small Businesses</span>
                </h1>
              </Reveal>
            </div>

            {/* Scroll indicator */}
            <div className="animate-float absolute bottom-50 left-1/2 -translate-x-1/2">
              <div className="flex flex-col items-center gap-2 text-white/50">
                <span className="text-sm uppercase tracking-widest">Scroll</span>
                <div className="h-10 w-[1px] bg-gradient-to-b from-white/30 to-transparent" />
              </div>
            </div>
          </section>

          {/* ===== IMAGE WALL + EXPANDING CARD ===== */}
          <section className="px-4 py-24">
            <div className="mx-auto max-w-6xl">
              <div className="relative">
                {/* ImageWall */}
                <Reveal className="w-full">
                  <div className="overflow-hidden rounded-2xl">
                    <ImageWall />
                  </div>
                </Reveal>

                {/* ExpandingCard + label (overlay top-right on the same line as ImageWall) */}
                <Reveal className="lg:absolute lg:right-3 lg:top-1 lg:z-10 lg:mt-0">
                  <div className="flex flex-col items-center gap-4 rounded-2xl lg:bg-black/20 lg:p-4 lg:backdrop-blur-sm">
                    <p className="whitespace-nowrap text-center font-extrabold text-sm tracking-[0.2em] text-white">
                      Unlock Creativity With 
                      <br/>These Four Platforms
                    </p>
                    <div className="origin-top scale-[0.85] sm:scale-100">
                      <ExpandingCard />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

{/* ===== FEATURED ADS ===== */}
          <section id="explore" className="px-4 py-18">
            <div className="mx-auto max-w-6xl">
              <Reveal>
                <div className="mb-16 text-center">
                  <h2 className="mb-4 text-4xl font-bold text-white">New Releases</h2>
                  <div className="section-divider mb-4 max-w-xs" />
                  <p className="mx-auto max-w-2xl text-white/50">
                    A look at the newest AI models, tools, and breakthroughs shaping the future.
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div className="mx-auto max-w-2xl">
                  <FeaturedAdsCarousel slides={techCards.slice(0, 3)} />
                </div>
              </Reveal>
            </div>
          </section>

          {/* ===== HORIZONTAL TOOL BARS ===== */}
          <section className="px-4 py-24">
            <div className="mx-auto max-w-5xl">
              <Reveal>
                <div className="mb-16 text-center">
                  <h2 className="mb-4 text-4xl font-bold text-white">AI Tool Libraries in Action</h2>
                  <div className="section-divider mb-4 max-w-xs" />
                  <p className="mx-auto max-w-2xl text-white/50">
                    Explore a curated library of AI tools built to help create content, automate tasks, and scale.
                  </p>
                </div>
              </Reveal>


              <div className="space-y-10">
                {tools.map((tool, i) => (
                  <Reveal key={i} delay={i * 120}>
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`tool-bar group flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all hover:border-white/20 hover:bg-white/[0.06] md:flex-row md:items-center ${
                        i % 2 === 1 ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      {/* Image */}
                      <div className="relative flex-shrink-0 overflow-hidden rounded-xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                        <img
                          src={tool.image}
                          alt={tool.alt}
                          className="h-40 w-full object-cover md:h-32 md:w-48"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                          }}
                        />
                        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <h3 className="text-xl font-semibold text-white">{tool.title}</h3>
                          <ArrowRight className="h-4 w-4 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-white" />
                        </div>
                        <p className="mb-3 text-sm leading-relaxed text-white/50">{tool.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="font-semibold text-emerald-400">{tool.stat}</span>
                          <span className="text-white/30">•</span>
                          <span className="text-white/40">{tool.statLabel}</span>
                        </div>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ===== TRANSFORM WITH AGENTIC AI ===== */}
          <section id="agentic" className="px-4 py-24">
            <div className="mx-auto max-w-6xl">
{/* ===== Recommended platforms ===== */}
              <Reveal>
                <div className="mb-12 mt-20 text-center">
                  <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
                    Recommended Platforms
                  </h2>
                  <div className="section-divider mb-4 max-w-xs" />
                  <p className="mx-auto max-w-2xl text-white/50">
                    Hand-picked AI platforms small businesses can adopt today to start
                    automating work and growing faster.
                  </p>
                </div>
              </Reveal>

              {/* ===== 6 Agentic Image Cards ===== */}
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {agenticImageCards.map((card, i) => (
                  <Reveal key={card.title} delay={i * 80}>
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="agentic-card group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.06]"
                    >
                      {/* Top-right text badge */}
                      <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">
                        {card.tag}
                      </span>

                      {/* Image with unique shape */}
                      <div className={`relative m-3 aspect-[4/3] overflow-hidden ${
                        card.shape === "arch" ? "shape-arch"
                        : card.shape === "circle" ? "shape-circle"
                        : card.shape === "rounded" ? "shape-rounded"
                        : card.shape === "hexagon" ? "shape-hexagon"
                        : card.shape === "blob" ? "shape-blob"
                        : "shape-diamond"
                      }`}>
                        <img
                          src={card.image}
                          alt={card.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                          }}
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                      </div>

                      {/* Bottom text */}
                      <div className="p-5 pt-2">
                        <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/50">{card.desc}</p>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>

              {/* ===== TRANSFORM WITH AGENTIC AI ===== */}
              <section id="transform-business" className=""></section>
              <Reveal>
                <div className="mt-55 mb-18 text-center">
                  <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
                    Transform Your Business
                    <br className="hidden md:block" />{' '}
                    <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                      With Agentic AI
                    </span>
                  </h2>
                  <div className="section-divider mb-4 max-w-xs" />
                  <p className="mx-auto max-w-2xl text-white/50">
                    Agentic AI and AI copilots don&apos;t just answer questions — they take
                    action. Deploy autonomous agents and coding copilots that plan,
                    execute, and complete real business work end to end.
                  </p>
                </div>
              </Reveal>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {agenticTools.map((tool, i) => {
                  const ToolIcon = tool.icon
                  return (
                    <Reveal key={tool.name} delay={i * 80}>
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/[0.06] ${tool.border}`}
                      >
                        {/* Logo + badge */}
                        <div className="mb-5 flex items-center justify-between">
                          <span
                            className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br font-heading text-xl font-bold text-white ring-1 ring-inset ring-white/10 ${tool.gradient}`}
                          >
                            {tool.logo}
                          </span>
                          <ToolIcon className="size-5 text-white/30 transition-colors group-hover:text-white" />
                        </div>

                        <h3 className="text-lg font-semibold text-white">
                          {tool.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-white/40">
                          {tool.tagline}
                        </p>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">
                          {tool.desc}
                        </p>
<span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                          Checkout
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </a>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </section>

          {/* ===== TECH TRENDS SWIPER ===== */}
          <section className="px-4 py-24">
            <div className="mx-auto max-w-6xl">
              <Reveal>
<div className="mb-12 text-center">
                  <h2 className="mb-4 text-4xl font-bold text-white">Why AI for My Business?</h2>
                  <div className="section-divider mb-4 max-w-xs" />
                  <p className="mx-auto max-w-2xl text-white/50">
                    Swipe through the reasons AI can transform your business — from saving time to growing sales.
                  </p>
                </div>
              </Reveal>

              <div className="trend-scroll pb-4">
                {trends.map((trend, i) => {
                  const Icon = trend.icon
                  return (
                    <Reveal key={i} delay={i * 60}>
                      <div className="group w-[300px] flex-shrink-0 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all hover:border-white/20 hover:bg-white/[0.06]">
                        <div className={`mb-4 inline-flex rounded-xl ${trend.bg} p-3`}>
                          <Icon className={`h-6 w-6 ${trend.color}`} />
                        </div>
                        <h3 className="mb-2 text-lg font-semibold text-white">{trend.title}</h3>
                        <p className="text-sm leading-relaxed text-white/50">{trend.desc}</p>
                      </div>
                    </Reveal>
                  )
                })}
              </div>

              <div className="mt-6 flex justify-center gap-2">
                {trends.map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-white/20 transition-all hover:bg-white/40"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ===== CTA ===== */}
          <section className="px-4 py-24">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <div className="animate-float mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur">
                  <Star className="h-4 w-4 text-yellow-400" />
                  The Future is Here
                </div>
              </Reveal>

              <Reveal delay={150}>
                <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                  Ready to Explore AI for
                  <br />
                  <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                    Your Business?
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={300}>
                <p className="mx-auto mb-10 max-w-xl text-white/50">
                  Join hundreds of Ghanaian SMEs already discovering how AI can streamline operations, boost sales, and unlock new opportunities.
                </p>
              </Reveal>

              <Reveal delay={450}>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition-all hover:bg-white/90"
                  >
                    <Zap className="h-5 w-5" />
                    Get Started
                  </a>
                  <a
                    href="/research"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 font-semibold text-white/70 backdrop-blur transition-all hover:border-white/40 hover:text-white"
                  >
                    <BookOpen className="h-5 w-5" />
                    Read Our Research
                  </a>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Footer spacing */}
          <div className="h-20" />
        </div>
      </div>
    </main>
  )
}
