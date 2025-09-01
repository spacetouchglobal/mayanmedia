"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const quotes = [
  {
    quote:
      "MayanMedia transformed our launch with a cinematic spot and a high‑performing social plan. On time, on brand.",
    author: "N. Rivera, Head of Marketing, Urban Threads",
  },
  {
    quote: "Lean crew, big results. Their edits increased our watch‑through rates by 38% across Reels and Shorts.",
    author: "A. Chen, Founder, Daily Drip Cafe",
  },
  {
    quote: "From pre‑pro to delivery, the team was buttoned up. Our partners loved the creative and the process.",
    author: "J. Patel, Partnerships Manager, City Fest",
  },
]

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-balance text-3xl font-semibold tracking-tight">Client feedback</h2>
      <p className="mt-2 text-muted-foreground">Trusted by brands, festivals, and growing startups.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {quotes.map((q, i) => (
          <motion.div
            key={q.author}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Card className="h-full">
              <CardContent className="flex h-full flex-col p-6">
                <p className="text-pretty text-base leading-relaxed">“{q.quote}”</p>
                <p className="mt-4 text-sm font-medium text-muted-foreground">— {q.author}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
