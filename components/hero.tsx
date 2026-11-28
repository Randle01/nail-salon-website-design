import Image from 'next/image'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div className="flex flex-col gap-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Nail Salon &amp; Day Spa</p>
        <h1 className="font-serif text-5xl leading-tight text-balance md:text-6xl">
          Beautiful nails, a calmer you.
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
          From a quick polish change to a full afternoon of spa pampering, Lumière offers manicures,
          pedicures, nail enhancements, facials, waxing and massage, all under one roof.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#services" className={cn(buttonVariants({ size: 'lg' }), 'h-11 rounded-full px-6')}>
            View Services
          </a>
          <a
            href="#spa"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 rounded-full px-6')}
          >
            Spa Packages
          </a>
        </div>
        <dl className="mt-4 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
          <div>
            <dt className="text-xs text-muted-foreground">Services</dt>
            <dd className="font-serif text-3xl">40+</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Polish shades</dt>
            <dd className="font-serif text-3xl">300+</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Happy guests</dt>
            <dd className="font-serif text-3xl">12k</dd>
          </div>
        </dl>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl shadow-primary/10">
        <Image
          src="/images/hero.png"
          alt="Bright Lumière salon interior with pedicure chairs and manicure stations"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
