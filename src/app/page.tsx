import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Hero } from "@/components/site/hero"
import { SectionHeading } from "@/components/site/section-heading"
import { ProcessSteps } from "@/components/site/process-steps"
import { CtaBanner } from "@/components/site/cta-banner"
import { Marquee } from "@/components/site/marquee"
import { CapabilitiesBand } from "@/components/site/capabilities-band"
import { services } from "@/lib/site"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* Services teaser */}
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="What we do" title="Services built for impact">
            Modular offerings that adapt to your campaign and budget—always focused on outcomes.
          </SectionHeading>
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            View all services <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-500 hover:shadow-xl hover:shadow-teal-600/15"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/15 to-amber-500/15 text-primary">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CapabilitiesBand />

      {/* Process highlight */}
      <section className="bg-muted/60 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="How we work" title="From brief to launch">
              A streamlined pipeline that keeps stakeholders aligned and timelines tight.
            </SectionHeading>
            <Link href="/process" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              See our full process <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <SectionHeading eyebrow="About us" title="Story meets strategy">
            We blend cinematic craft with channel-native strategy. From ideation to delivery, our team ensures each
            asset is optimized for the platform and the audience it serves.
          </SectionHeading>
          <div className="md:justify-self-end">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-semibold transition-colors hover:bg-muted"
            >
              More about MayanMedia <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
