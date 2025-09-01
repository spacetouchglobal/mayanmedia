"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Share2, Film, Clapperboard, Link2 } from "lucide-react"

const services = [
  {
    icon: Share2,
    title: "Social Media Management",
    description:
      "Strategy, content, and community across platforms to grow your audience and drive measurable results.",
  },
  {
    icon: Film,
    title: "Film & Video Editing",
    description: "Narrative and commercial edits with cinematic pacing, sound design, and color that resonate.",
  },
  {
    icon: Clapperboard,
    title: "Production Services",
    description: "End‑to‑end production: pre‑pro, on‑set, and post. Crews, locations, logistics—handled.",
  },
  {
    icon: Link2,
    title: "Brand Integration",
    description: "Partner with creators and integrate your brand authentically within premium content.",
  },
]

export function Services() {
  return (
    <section id="services" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          className="text-balance font-sans text-3xl font-semibold md:text-4xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.5 }}
        >
          Services built for impact
        </motion.h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
          Modular offerings that adapt to your campaign and budget—always focused on outcomes.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Card className="h-full transition-transform hover:-translate-y-1">
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-base">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{s.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
