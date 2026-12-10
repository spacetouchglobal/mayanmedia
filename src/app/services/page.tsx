/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { CtaBanner } from "@/components/site/cta-banner"
import { services } from "@/lib/site"

export const metadata: Metadata = { title: "Services" }

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Content that moves people and metrics">
        From concept to cut-down, we build content across social, editing, production and brand partnerships.
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-500 hover:shadow-xl hover:shadow-teal-600/15"
            >
              <div className="overflow-hidden">
                <img
                  src={s.image}
                  alt={`${s.title} illustration`}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
