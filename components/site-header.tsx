import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#spa', label: 'Spa Packages' },
  { href: '#about', label: 'About' },
  { href: '#visit', label: 'Visit' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="font-serif text-2xl font-semibold tracking-wide text-foreground">
          Lumière<span className="text-primary"> Nail &amp; Spa</span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="tel:+15555550123" className={cn(buttonVariants({ size: 'lg' }), 'rounded-full px-5')}>
          Book Now
        </a>
      </div>
    </header>
  )
}
