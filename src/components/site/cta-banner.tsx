import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/site"

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-600 via-teal-800 to-amber-900 px-6 py-14 text-center text-white md:px-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
          Ready to create something cinematic?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-teal-50">
          Tell us about your goals and we’ll design a plan across production and social.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-teal-800 transition-transform hover:-translate-y-0.5"
          >
            Start a project
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
