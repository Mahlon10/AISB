import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import {
  ShieldCheck,
  Scale,
  Eye,
  Fingerprint,
  Bot,
  Users,
  AlertTriangle,
  Briefcase,
  FileWarning,
  Skull,
  RefreshCcw,
  Leaf,
  Lock,
  Globe,
  Landmark,
  FileCheck2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

const principles = [
  {
    icon: Scale,
    title: 'Fairness',
    body: 'AI systems must be designed and deployed in ways that avoid bias and discrimination, ensuring equitable outcomes across gender, ethnicity, income, and geography.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    body: 'Organisations should be clear about when AI is in use, how it makes decisions, and what data it relies on — so people can understand and challenge outcomes.',
  },
  {
    icon: Fingerprint,
    title: 'Accountability',
    body: 'Clear lines of responsibility must exist for AI decisions. Humans remain answerable for the systems they build, deploy, and govern — even when they act autonomously.',
  },
  {
    icon: Lock,
    title: 'Privacy & Data Protection',
    body: 'AI depends on data, but its use must respect individual privacy, honour consent, and comply with data protection laws such as Ghana’s Data Protection Act.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Security',
    body: 'AI systems should be robust, predictable, and safe to use. They must be protected against misuse, adversarial attacks, and unintentional harmful behaviour.',
  },
  {
    icon: Users,
    title: 'Inclusivity & Benefit',
    body: 'The benefits of AI should be shared broadly, designed with and for the communities they serve — including underserved groups and small businesses across Ghana.',
  },
]

const ethicalConcerns = [
  {
    icon: AlertTriangle,
    title: 'Algorithmic Bias',
    body: 'Models trained on incomplete or biased data can replicate and amplify existing inequalities, affecting credit, hiring, and access to services for marginalised groups.',
  },
  {
    icon: Briefcase,
    title: 'Job Displacement',
    body: 'Automation can reshape labour markets. Businesses must plan for reskilling, upskilling, and fair transitions so progress in productivity does not leave workers behind.',
  },
  {
    icon: FileWarning,
    title: 'Data Privacy & Consent',
    body: 'Small businesses often collect customer data without clear consent or purpose limits, raising serious risks under data protection law and eroding customer trust.',
  },
  {
    icon: Skull,
    title: 'Misinformation & Deepfakes',
    body: 'Generative AI can produce convincing fake content. Without safeguards, this can fuel misinformation, fraud, and reputational damage in business and public life.',
  },
  {
    icon: Bot,
    title: 'Autonomy & Control',
    body: 'As AI agents become more autonomous, questions arise about who retains final control over consequential decisions and how to prevent over-reliance on black boxes.',
  },
  {
    icon: Leaf,
    title: 'Environmental Impact',
    body: 'Training and running large models consumes significant energy and water. Responsible AI must account for its environmental footprint and pursue efficiency.',
  },
]

const legalFrameworks = [
  {
    icon: Landmark,
    title: 'Ghana: Data Protection Act',
    body: 'Ghana’s data protection regime sets rules for collecting, storing, and processing personal data. AI systems that handle personal data must comply with these obligations and the Data Protection Commission’s guidance.',
  },
  {
    icon: Globe,
    title: 'African Union AI Strategy',
    body: 'The AU is developing a continental strategy and model legal instruments for AI, emphasising human-centred development, local data, and inclusive growth across member states.',
  },
  {
    icon: FileCheck2,
    title: 'EU AI Act & GDPR',
    body: 'For businesses operating internationally, the EU AI Act introduces risk-based requirements for AI systems, while the GDPR imposes strict data protection duties that shape how AI may be trained and used.',
  },
  {
    icon: Scale,
    title: 'Compliance & Liability',
    body: 'Organisations must understand who is liable when AI causes harm, comply with consumer protection law, and adopt governance structures that document decisions and audit trails.',
  },
]

const practiceChecklist = [
  'Conduct an AI impact and risk assessment before deployment.',
  'Document where and how AI is used in your business.',
  'Establish clear consent and purpose limits for customer data.',
  'Test for bias and monitor outcomes over time.',
  'Keep a human in the loop for consequential decisions.',
  'Provide clear channels for users to question or appeal AI decisions.',
  'Ensure data security and protect against AI misuse.',
  'Account for the environmental cost of the systems you run.',
]

export const metadata = {
  title: 'Ethical & Legal Considerations of AI',
  description:
    'Responsible AI — explore the ethical and legal concerns of artificial intelligence, including fairness, transparency, accountability, privacy, and governance frameworks.',
}

export default function EthicsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              Responsible AI · Governance · Trust
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-heading text-4xl font-bold sm:text-5xl lg:text-6xl">
              Ethical & Legal Considerations{' '}
              <span className="text-primary">of AI</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              As artificial intelligence becomes woven into the fabric of small
              business and daily life, we must build it responsibly. This page
              explores the principles, concerns, and legal frameworks that
              guide the fair, transparent, and accountable use of AI.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Principles of Responsible AI
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              The values that should guide every AI system
            </h2>
            <p className="mt-4 text-muted-foreground">
              Responsible AI is not an afterthought — it is a foundation. These
              principles shape how we design, build, and govern AI so that it
              serves people fairly and safely.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-border bg-card/50 p-7 transition-colors hover:border-primary/50">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <p.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold">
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

      {/* Ethical Concerns */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Key Ethical Concerns
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              The challenges we must confront
            </h2>
            <p className="mt-4 text-muted-foreground">
              From bias to privacy to the environment, AI raises serious
              questions that individuals, businesses, and policymakers cannot
              afford to ignore.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ethicalConcerns.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-border bg-card/50 p-7 transition-colors hover:border-accent/50">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <c.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & Regulatory Framework */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Legal & Regulatory Framework
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Governing AI within the law
            </h2>
            <p className="mt-4 text-muted-foreground">
              AI operates within a growing web of laws and regulations. From
              local data protection to continental and international frameworks,
              compliance is a core part of responsible deployment.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {legalFrameworks.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="flex h-full gap-5 rounded-2xl border border-border bg-card/50 p-7 transition-colors hover:border-primary/50">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <f.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      {f.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {f.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Responsible AI in Practice */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  In Practice
                </p>
                <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  Being responsible in practice
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Responsibility is measured in concrete actions. Whether you
                  are a developer, a business owner, or a policymaker, these
                  steps help translate ethical principles into daily practice.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-8 rounded-2xl border border-border bg-card/50 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <RefreshCcw className="size-5 text-primary" />
                    <h3 className="font-heading text-lg font-semibold">
                      A living commitment
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Responsible AI is not a one-time checkbox. It demands
                    continuous monitoring, auditing, and improvement as systems,
                    laws, and societal expectations evolve.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={80}>
              <ul className="space-y-3">
                {practiceChecklist.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card/50 p-4 transition-colors hover:border-primary/40"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm leading-relaxed text-foreground/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 bg-card/30">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:py-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              Responsible AI in Ghana
            </span>
            <h2 className="mt-6 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Build AI you can trust
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              We are committed to advancing AI for Ghana&apos;s small businesses
              in a way that is ethical, lawful, and inclusive. Have questions
              or want to collaborate on responsible AI?
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get in touch
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50"
              >
                Explore our research
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
