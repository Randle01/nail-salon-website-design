import Image from 'next/image'
import { Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const packages = [
  {
    name: 'Mani + Pedi Duo',
    duration: '90 min',
    price: '$75',
    items: ['Spa manicure', 'Deluxe spa pedicure', 'Complimentary tea or mimosa'],
    featured: false,
  },
  {
    name: 'Full Spa Day',
    duration: '4 hours',
    price: '$249',
    items: ['Swedish massage (60 min)', 'Signature facial', 'Gel manicure & spa pedicure', 'Light lunch & robe lounge'],
    featured: true,
  },
  {
    name: 'Relax & Renew',
    duration: '2.5 hours',
    price: '$165',
    items: ['Hot stone massage (75 min)', 'Express facial', 'Classic pedicure'],
    featured: false,
  },
]

export function SpaPackages() {
  return (
    <section id="spa" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Full Spa</p>
            <h2 className="mt-3 font-serif text-4xl text-balance md:text-5xl">Treat yourself to a full spa experience</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Our packages combine our most-loved treatments into one unhurried visit. Perfect for birthdays,
              bridal parties or simply a well-earned day off.
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src="/images/spa.png"
              alt="Calm spa treatment room with massage table, candles and stones"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className={cn(
                'flex flex-col rounded-2xl border p-8',
                pkg.featured ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card',
              )}
            >
              {pkg.featured && (
                <span className="mb-4 w-fit rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium uppercase tracking-wider">
                  Most popular
                </span>
              )}
              <h3 className="font-serif text-3xl">{pkg.name}</h3>
              <p className={cn('text-sm', pkg.featured ? 'opacity-80' : 'text-muted-foreground')}>{pkg.duration}</p>
              <p className="mt-6 font-serif text-5xl">{pkg.price}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="tel:+15555550123"
                className={cn(
                  buttonVariants({ variant: pkg.featured ? 'secondary' : 'default', size: 'lg' }),
                  'mt-8 h-11 rounded-full',
                )}
              >
                Book {pkg.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
