import { ShieldCheck, Heart, Clock } from 'lucide-react'

const values = [
  { icon: ShieldCheck, title: 'Spotless & safe', text: 'Autoclave-sterilized tools and liner-protected pedicure tubs for every guest.' },
  { icon: Heart, title: 'Gentle, skilled hands', text: 'Licensed nail technicians and estheticians with years of experience.' },
  { icon: Clock, title: 'Walk-ins welcome', text: 'Appointments recommended, but we always try to fit you in.' },
]

const reviews = [
  { quote: 'The deluxe pedicure is pure heaven. My feet have never felt this good.', name: 'Maria L.' },
  { quote: 'Booked the Full Spa Day for my birthday and it was the most relaxing day of my year.', name: 'Jasmine T.' },
  { quote: 'My gel manicure lasted three weeks without a single chip. I am a customer for life!', name: 'Priya K.' },
]

export function About() {
  return (
    <section id="about" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Why Lumière</p>
          <h2 className="mt-3 font-serif text-4xl text-balance md:text-5xl">Care you can see and feel</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-background text-primary">
                <value.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl">{value.title}</h3>
              <p className="mt-2 leading-relaxed text-secondary-foreground/80">{value.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="rounded-2xl bg-background p-6">
              <blockquote className="font-serif text-xl leading-snug">{`“${review.quote}”`}</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{review.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
