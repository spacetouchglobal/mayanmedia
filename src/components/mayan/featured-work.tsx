"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const projects = [
  {
    title: "Urban Apparel Launch",
    tags: ["Brand Integration", "Video"],
    image: "/urban-apparel-video-shoot-scene-nighttime-city.png",
  },
  {
    title: "Cafe Growth Sprint",
    tags: ["Social Media", "UGC"],
    image: "/social-media-content-creation-cafe-lifestyle.png",
  },
  {
    title: "Festival Recap",
    tags: ["Production", "Editing"],
    image: "/film-production-festival-crowd-stage-lights.png",
  },
]

export function FeaturedWork() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight">Featured work</h2>
          <p className="mt-2 text-muted-foreground">
            A selection of recent campaigns crafted by our production and social teams.
          </p>
        </div>
        <Link href="/services" className="text-primary underline-offset-4 hover:underline">
          View services
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Card className="overflow-hidden">
              <CardHeader className="p-0">
                <img
                  src={p.image || "/placeholder.svg"}
                  alt={p.title}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg">{p.title}</CardTitle>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
