"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    title: "Discovery",
    desc: "We align on goals, brand voice, audience and KPIs to determine the right channels and formats.",
  },
  {
    title: "Pre‑production",
    desc: "Scripting, shot lists, logistics, and talent ensure production runs smoothly.",
  },
  {
    title: "Production",
    desc: "On‑set direction with a lean crew and high quality gear for efficient capture.",
  },
  {
    title: "Editing & Launch",
    desc: "Crisp cuts, color, sound design, and platform‑native versions, then go‑live.",
  },
]

export function Process() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-balance text-3xl font-semibold tracking-tight">Our process</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        A streamlined pipeline from brief to launch that keeps stakeholders aligned and timelines tight.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <span className="text-sm font-semibold">{i + 1}</span>
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
