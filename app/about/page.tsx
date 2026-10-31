import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import {
  GraduationCap,
  Sprout,
  Landmark,
  Store,
  HeartPulse,
  Rocket,
  Sparkles,
} from 'lucide-react'

const teams = [
  {
    icon: GraduationCap,
    title: 'Education',
    body: 'Exploring how AI can personalize learning, support teachers, and expand quality education across Ghana.',
  },
  {
    icon: Sprout,
    title: 'Agriculture',
    body: 'Applying AI to crop advisories, market intelligence, and climate resilience for Ghanaian farmers.',
  },
  {
    icon: Landmark,
    title: 'Finance',
    body: 'Building inclusive financial tools and credit models that reach the unbanked and underserved.',
  },
  {
    icon: Store,
    title: 'Small Business',
    body: 'Turning frontier AI into practical tools for the SMEs that power Ghana’s economy.',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare',
    body: 'Using AI to improve diagnostics, access, and health outcomes in underserved communities.',
  },
  {
    icon: Rocket,
    title: 'Women in STEM (SHEROES)',
    body: 'Empowering women and girls in science, technology, engineering, and mathematics.',
  },
]

const originPillars = [
  {
    title: 'Research grounded in the field',
    body: 'Born from the conference’s six focus areas, our work is shaped by interviews, field engagements, and collaboration with Ghanaian organisations.',
  },
  {
    title: 'Agentic AI for real businesses',
    body: 'We bridge small businesses with practical AI solutions that enhance productivity, customer experiences, and growth.',
  },
  {
    title: 'A pipeline of young leaders',
    body: 'We foster collaboration, advancing AI innovation, and connecting Ghana’s AI ecosystem to real-world opportunities.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              Post Vitito Global Youth Leadership Conference Project
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6  font-heading text-4xl font-bold  sm:text-5xl lg:text-6xl">
              Enhancing Youth Leadership at the Intersection of{' '}
              <span className="text-primary">Globalization</span> and the
              <br/><span className="text-primary">AI Revolution</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              A youth-led research and innovation effort that began on March 4,
              2025 turning a single conference into applied AI projects for
              Ghana&apos;s development.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Conference story */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-14">
            {/* Image on the left */}
            <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-lg">
                <Image
                  src="/Ack.png"
                  alt="Youth leadership conference at GIMPA"
                  width={416}
                  height={520}
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>

            {/* Content around it */}
            <div className="space-y-5 text-base leading-relaxed text-foreground/90">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  Our origin story
                </p>
                <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  From Dialogue to Deployment
                </h2>
              </Reveal>
              <Reveal>
                <p>
                  On March 4, 2025, an international youth leadership conference
                  was held at GIMPA that brought together participants from the
                  Vitito Global Leadership Program, President K.A. Kufuor
                  Scholars Program, Beacons of Excellence Central Leadership
                  Program, Young African Leadership Initiative as well as
                  selected students from UPSA and GIMPA. The objective was to
                  provide a forum for the youth leaders to interact, jointly
                  research and have initial discussions about the role of AI in
                  Ghana&apos;s development.
                </p>
              </Reveal>
              <Reveal>
                <p>
                  Following this conference, six (6) project teams were formed to
                  undertake practical engagements on the role of Artificial
                  Intelligence (AI) on Ghana&apos;s development. The focus areas
                  included: education, agriculture, finance, small business,
                  healthcare and women in STEM (SHEROES). Each team has
                  undertaken extensive research through interviews, field
                  engagements and collaboration with selected Ghanaian
                  organisations.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Project teams */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Six project teams
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Focus areas shaping AI for Ghana&apos;s development
            </h2>
            <p className="mt-4 text-muted-foreground">
              Each team continues deep research through interviews, field
              engagements, and collaboration with Ghanaian organisations.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((t, i) => (
              <Reveal key={t.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-border bg-card/50 p-7 transition-colors hover:border-primary/50">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <t.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Origin of AI in Small Business */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Where we come from
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              AI in Small Business emerged from this conference
            </h2>
            <p className="mt-4 text-muted-foreground">
              The research group behind this site grew directly out of the
              conference&apos;s small business focus area helping propel its energy,
              networks, and mission forward.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {originPillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-7">
                  <h3 className="font-heading text-xl font-semibold text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Our Sponsors
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Championing Innovation Together
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our sponsors are key catalysts in driving innovation, 
              providing the expertise, resources, and networks required 
              to transform groundbreaking concepts into practical outcomes.
            </p>
          </Reveal>

          <Reveal className="mx-auto mt-14 max-w-5xl">
            <div className="overflow-hidden rounded-3xl border border-border bg-card/50 p-6 sm:p-10">
              <Image
                src="/partner.png"
                alt="Our partner organisations"
                width={1200}
                height={600}
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
