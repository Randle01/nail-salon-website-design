import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { SpaPackages } from '@/components/spa-packages'
import { About } from '@/components/about'
import { Visit } from '@/components/visit'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <SpaPackages />
        <About />
        <Visit />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        {`© ${new Date().getFullYear()} Lumière Nail & Spa. All rights reserved.`}
      </footer>
    </>
  )
}
