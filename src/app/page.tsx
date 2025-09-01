import { SiteHeader } from "@/components/mayan/site-header"
import { Hero } from "@/components/mayan/hero"
import { Services } from "@/components/mayan/services"
import { ClientsMarquee } from "@/components/mayan/clients-marquee"
import { About } from "@/components/mayan/about"
import { ContactForm } from "@/components/mayan/contact-form"
import { Process } from "@/components/mayan/process"
import { CtaBanner } from "@/components/mayan/cta-banner"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <Services />
      <Process />
      <ClientsMarquee />
      <About />
      <ContactForm />
      
    </main>
  )
}
