import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { navLinks, services, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site"

export function Footer() {
  return (
    <footer className="mt-24 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 px-2.5 py-1 text-sm font-extrabold text-white">
              Mayan
            </span>
            <span className="text-lg font-bold text-white">Media</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Social media management, film & video editing, production services, and brand integration—crafted to
            elevate your story across every channel.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="transition-colors hover:text-teal-400">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-teal-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2 transition-colors hover:text-teal-400">
                <Phone size={16} /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-teal-400"
              >
                <MessageCircle size={16} /> WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} MayanMedia. All rights reserved.
      </div>
    </footer>
  )
}
