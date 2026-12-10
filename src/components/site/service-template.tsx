"use client"

/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react"
import Link from "next/link"
import { Check } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"

type Props = { title: string; description: string; bullets: string[]; image: string }

export function ServiceTemplate({ title, description, bullets, image }: Props) {
  return (
    <>
      <PageHero eyebrow="Service" title={title}>
        {description}
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-teal-900/10"
          >
            <img src={image} alt={`${title} illustration`} className="aspect-[4/3] w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold tracking-tight">What’s included</h2>
            <ul className="mt-5 grid gap-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-teal-600 to-teal-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition-transform hover:-translate-y-0.5"
              >
                Request proposal
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-border px-7 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                All services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
