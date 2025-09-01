import { SiteHeader } from "@/components/mayan/site-header"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    href: "/services/social-media-management",
    title: "Social Media Management",
    desc: "Strategy, calendars, content creation, and analytics to grow your channels.",
  },
  {
    href: "/services/film-and-video-editing",
    title: "Film & Video Editing",
    desc: "Cinematic edits, color, sound, and platform‑native versions.",
  },
  {
    href: "/services/production-services",
    title: "Production Services",
    desc: "Pre‑pro through delivery: scripting, crew, locations, and on‑set direction.",
  },
  {
    href: "/services/brand-integration",
    title: "Brand Integration",
    desc: "Partner campaigns, UGC, and creator integrations that feel native.",
  },
]

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <header className="max-w-3xl">
          <h1 className="text-balance text-4xl font-semibold tracking-tight">Services</h1>
          <p className="mt-3 text-muted-foreground">
            From concept to cut‑down, we build content that moves people and metrics.
          </p>
        </header>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.href}>
              <CardHeader>
                <CardTitle className="text-xl">{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
                <div className="mt-4">
                  <Link href={s.href}>
                    <Button>Learn more</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
