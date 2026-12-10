"use client"

/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react"
import { processSteps } from "@/lib/site"

export function ProcessSteps({ layout = "grid" }: { layout?: "grid" | "alternate" }) {
  if (layout === "alternate") {
    return (
      <div className="space-y-16 md:space-y-24">
        {processSteps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
          >
            <div className={i % 2 ? "md:order-2" : ""}>
              <div className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-teal-900/10">
                <img src={s.image} alt={`${s.title} illustration`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
            </div>
            <div>
              <span className="text-6xl font-extrabold text-primary/20">0{i + 1}</span>
              <h2 className="-mt-2 text-3xl font-bold tracking-tight md:text-4xl">{s.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="group overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-500 hover:shadow-xl hover:shadow-teal-600/15"
        >
          <div className="relative overflow-hidden">
            <img
              src={s.image}
              alt={`${s.title} illustration`}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-extrabold text-teal-700 shadow">
              {i + 1}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-bold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
