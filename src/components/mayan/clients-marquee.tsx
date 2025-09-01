"use client"

import { motion } from "framer-motion"

// Simple marquee with repeating client badges
const clients = ["Axiom", "Nimbus", "Verde", "Solara", "Helix", "Orbit", "Quartz", "Pioneer"]

export function ClientsMarquee() {
  return (
    <section id="clients" className="border-b border-border py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-sans text-xl font-semibold md:text-2xl">Brands we’ve partnered with</h3>
          <p className="text-xs text-muted-foreground md:text-sm">Select past collaborations</p>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-4"
            aria-hidden="true"
            initial={{ x: 0 }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            {[...clients, ...clients].map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="whitespace-nowrap rounded-full border border-border bg-muted px-4 py-2 text-sm text-foreground"
              >
                {c}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
