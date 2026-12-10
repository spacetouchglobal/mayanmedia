import type { Metadata } from "next"
/* eslint-disable @next/next/no-img-element */
import { Phone, MessageCircle } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { ContactForm } from "@/components/site/contact-form"
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site"

export const metadata: Metadata = { title: "Contact" }

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s create something great">
        Tell us about your project and goals, and we’ll get back to you.
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-5">
        <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-2 lg:self-start">
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-teal-500"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Phone size={22} />
            </span>
            <span>
              <span className="block text-sm text-muted-foreground">Call us</span>
              <span className="font-semibold">{PHONE_DISPLAY}</span>
            </span>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-[#25D366]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#128C4B]">
              <MessageCircle size={22} />
            </span>
            <span>
              <span className="block text-sm text-muted-foreground">WhatsApp</span>
              <span className="font-semibold">{PHONE_DISPLAY}</span>
            </span>
          </a>
          <div className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-teal-900/10">
            <img src="/images/process-discovery.svg" alt="Planning your project together" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
