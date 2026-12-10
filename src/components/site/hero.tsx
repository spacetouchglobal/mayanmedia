"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, Play } from "lucide-react"

const stages = ["Plan", "Shoot", "Edit", "Launch"]

export function Hero() {
  return (
    <section className="hero-bg relative isolate overflow-hidden text-white">

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-slate-300"
          >
            <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_0_4px_rgba(45,212,191,.25)]" />
            Film · Video · Social · Brand
          </motion.span>
          <motion.h1
            className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Cinematic media that{" "}
            <span className="bg-gradient-to-r from-teal-300 to-amber-400 bg-clip-text text-transparent">
              moves your audience.
            </span>
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-300"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            MayanMedia specializes in social media management, film and video editing, production services, and brand
            integration—crafted to elevate your story across every channel.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/30 transition-transform hover:-translate-y-0.5"
            >
              Start a project <ArrowRight size={16} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Explore services
            </Link>
          </motion.div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-teal-800 via-slate-950 to-amber-900 shadow-2xl shadow-black/50 transition-transform duration-500 hover:rotate-0">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,.04)_0_2px,transparent_2px_6px)]" />
            <div className="absolute left-1/2 top-[42%] flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-pulse items-center justify-center rounded-full bg-white shadow-[0_0_0_14px_rgba(255,255,255,.14)]">
              <Play className="ml-1 h-9 w-9 fill-teal-600 text-teal-600" />
            </div>
            <div className="absolute inset-x-5 bottom-5 flex h-12 gap-1 rounded-xl bg-black/40 p-2">
              {["bg-teal-400", "bg-amber-400", "bg-pink-400", "bg-teal-400", "bg-amber-400", "bg-teal-400", "bg-pink-400"].map(
                (c, i) => (
                  <span key={i} className={`flex-1 rounded-md ${c}`} />
                )
              )}
            </div>
          </div>
          {stages.map((s, i) => (
            <motion.span
              key={s}
              className="absolute rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-xl"
              style={{
                left: i % 2 === 0 ? "-6%" : undefined,
                right: i % 2 === 1 ? "-6%" : undefined,
                top: `${12 + i * 20}%`,
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            >
              <span className="mr-2 text-teal-600">0{i + 1}</span>
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
