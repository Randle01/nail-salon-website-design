import { MapPin, Phone, Mail } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const hours = [
  { days: 'Monday – Friday', time: '9:30 AM – 8:00 PM' },
  { days: 'Saturday', time: '9:00 AM – 7:00 PM' },
  { days: 'Sunday', time: '10:00 AM – 6:00 PM' },
]

export function Visit() {
  return (
    <section id="visit" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Visit Us</p>
          <h2 className="mt-3 font-serif text-4xl text-balance md:text-5xl">Your appointment awaits</h2>
          <address className="mt-8 flex flex-col gap-4 not-italic">
            <p className="flex items-center gap-3">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              128 Blossom Avenue, Suite 2, Springfield
            </p>
            <a href="tel:+15555550123" className="flex items-center gap-3 hover:text-primary">
              <Phone className="size-5 text-primary" aria-hidden="true" />
              (555) 555-0123
            </a>
            <a href="mailto:hello@lumierenailspa.com" className="flex items-center gap-3 hover:text-primary">
              <Mail className="size-5 text-primary" aria-hidden="true" />
              hello@lumierenailspa.com
            </a>
          </address>
          <a href="tel:+15555550123" className={cn(buttonVariants({ size: 'lg' }), 'mt-8 h-11 rounded-full px-6')}>
            Call to Book
          </a>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8">
          <h3 className="font-serif text-3xl">Opening Hours</h3>
          <dl className="mt-6 flex flex-col divide-y divide-border">
            {hours.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 py-4">
                <dt className="text-muted-foreground">{row.days}</dt>
                <dd className="font-medium">{row.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">
            Gift cards available in store. Group and bridal bookings welcome. Please call ahead.
          </p>
        </div>
      </div>
    </section>
  )
}
