"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type Props = {
  title: string
  description: string
  bullets: string[]
//   imageQuery: string
  imageSrc: string 
}

export function ServiceTemplate({ title, description, bullets,imageSrc }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <Badge className="mb-3" variant="secondary">
          Service
        </Badge>
        <h1 className="text-balance text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
      </motion.header>

      <div className="grid gap-8 md:grid-cols-2">
       <motion.img
  initial={{ opacity: 0, scale: 0.98 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
  src={imageSrc}   // 👈 use directly
  alt={`${title} reference visual`}
  className="h-full w-full rounded-md border border-border object-cover"
  loading="lazy"
/>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-xl font-semibold">What’s included</h2>
          <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm text-muted-foreground">
            {bullets.map((b) => (
              <li key={b} className="marker:text-primary">
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3">
            <Link href="/#contact">
              <Button>Request proposal</Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary">All services</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
