import Link from 'next/link'
import { Logo } from '@/components/logo'

const groups = [
  {
    title: 'Explore',
    links: [
      { href: '/research', label: 'Research' },
      { href: '/library', label: 'Library' },
      { href: '/channel', label: 'Channel' },
      { href: '/products', label: 'Products' },
      { href: '/whitepaper', label: 'Whitepaper' },
    ],
  },
  {
    title: 'Group',
    links: [
      { href: '/team', label: 'Team' },
      { href: '/contact', label: 'Contact' },
      { href: '/#mission', label: 'Mission' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4 lg:col-span-2">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A research group advancing applied and agentic AI for small
            businesses across Ghana — turning frontier research into tools
            entrepreneurs can actually use.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Accra · Kumasi · Tamale
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {group.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} AI in Small Business Research Group.</p>
          <p className="font-mono">Built for Ghana&apos;s entrepreneurs.</p>
        </div>
      </div>
    </footer>
  )
}
