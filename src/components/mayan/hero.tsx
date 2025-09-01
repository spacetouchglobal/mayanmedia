"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <motion.h1
          className="text-balance font-sans text-4xl font-bold leading-tight text-foreground md:text-6xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Cinematic media that moves your audience.
        </motion.h1>

        <motion.p
          className="mt-4 max-w-2xl text-pretty text-base leading-6 text-muted-foreground md:text-lg"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          MayanMedia specializes in social media management, film and video editing, production services, and brand
          integration—crafted to elevate your story across every channel.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <Button className="bg-primary text-primary-foreground hover:opacity-90" asChild>
            <a href="/contact">Start a project</a>
          </Button>
          <Button variant="secondary" asChild>
            <a href="/services">Explore services</a>
          </Button>
        </motion.div>

        {/* subtle animated overlay accent */}
        {/* <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -z-10 mx-auto mt-8 h-24 max-w-6xl rounded-xl bg-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        /> */}
      </div>
    </section>
  )
}
