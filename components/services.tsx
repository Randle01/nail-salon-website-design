import Image from 'next/image'
import { Hand, Footprints, Sparkles, Flower2, Leaf, Brush } from 'lucide-react'

type Service = { name: string; detail: string; price: string }
type Category = { title: string; icon: typeof Hand; services: Service[] }

const categories: Category[] = [
  {
    title: 'Manicures',
    icon: Hand,
    services: [
      { name: 'Classic Manicure', detail: 'Shape, cuticle care, massage & polish', price: '$25' },
      { name: 'Gel Manicure', detail: 'Long-lasting chip-free shine', price: '$40' },
      { name: 'Spa Manicure', detail: 'Exfoliation, mask & paraffin wax', price: '$45' },
      { name: 'French Manicure', detail: 'Timeless white tips', price: '$32' },
    ],
  },
  {
    title: 'Pedicures',
    icon: Footprints,
    services: [
      { name: 'Classic Pedicure', detail: 'Soak, callus care, massage & polish', price: '$35' },
      { name: 'Gel Pedicure', detail: 'Classic pedicure with gel polish', price: '$50' },
      { name: 'Deluxe Spa Pedicure', detail: 'Sea salt scrub, mask & hot towels', price: '$60' },
      { name: 'Hot Stone Pedicure', detail: 'Warm stone massage & paraffin', price: '$70' },
    ],
  },
  {
    title: 'Nail Enhancements',
    icon: Brush,
    services: [
      { name: 'Acrylic Full Set', detail: 'Any length & shape', price: '$55' },
      { name: 'Dip Powder', detail: 'Lightweight, durable color', price: '$48' },
      { name: 'Gel-X Extensions', detail: 'Soft gel tips, natural feel', price: '$65' },
      { name: 'Nail Art', detail: 'Per nail, hand-painted designs', price: 'from $5' },
    ],
  },
  {
    title: 'Facials',
    icon: Sparkles,
    services: [
      { name: 'Signature Facial', detail: '60 min cleanse, extract & glow', price: '$85' },
      { name: 'Hydrating Facial', detail: 'Hyaluronic boost for dry skin', price: '$95' },
      { name: 'Express Facial', detail: '30 min refresh', price: '$50' },
    ],
  },
  {
    title: 'Massage',
    icon: Leaf,
    services: [
      { name: 'Swedish Massage', detail: '60 min full body relaxation', price: '$90' },
      { name: 'Deep Tissue', detail: '60 min targeted tension relief', price: '$105' },
      { name: 'Hot Stone Massage', detail: '75 min warming therapy', price: '$120' },
    ],
  },
  {
    title: 'Waxing & Lashes',
    icon: Flower2,
    services: [
      { name: 'Eyebrow Wax', detail: 'Clean, defined shape', price: '$15' },
      { name: 'Full Leg Wax', detail: 'Smooth from hip to ankle', price: '$60' },
      { name: 'Lash Lift & Tint', detail: 'Curled, darker natural lashes', price: '$75' },
    ],
  },
]

export function Services() {
  return (
    <section id="services" className="bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Menu</p>
          <h2 className="mt-3 font-serif text-4xl text-balance md:text-5xl">Something for every hand, foot &amp; mood</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Every service uses hospital-grade sterilized tools and fresh, single-use files and buffers.
          </p>
        </div>

        <div className="mb-14 grid gap-6 md:grid-cols-2">
          <FeatureImage
            src="/images/manicure.png"
            alt="Hands with a glossy nude-pink manicure resting on a cream towel"
            title="Manicures"
            caption="Classic, gel, French & spa"
          />
          <FeatureImage
            src="/images/pedicure.png"
            alt="Feet soaking in a basin with rose petals and lemon slices"
            title="Pedicures"
            caption="Soothing soaks & massage"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article key={category.title} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <category.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl">{category.title}</h3>
              </div>
              <ul className="flex flex-col gap-4">
                {category.services.map((service) => (
                  <li key={service.name} className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-medium">{service.name}</p>
                      <p className="text-sm text-muted-foreground">{service.detail}</p>
                    </div>
                    <span className="shrink-0 font-medium text-primary">{service.price}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureImage({ src, alt, title, caption }: { src: string; alt: string; title: string; caption: string }) {
  return (
    <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl">
      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-6 text-primary-foreground">
        <p className="font-serif text-3xl">{title}</p>
        <p className="text-sm opacity-90">{caption}</p>
      </figcaption>
    </figure>
  )
}
