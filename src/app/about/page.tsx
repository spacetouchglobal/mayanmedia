import type { Metadata } from "next"
import { Target, Eye, Check } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { CtaBanner } from "@/components/site/cta-banner"

export const metadata: Metadata = { title: "About" }

const capabilities = [
  "Campaign planning",
  "Script development",
  "On-set production",
  "Editorial & color",
  "Motion graphics",
  "Multi-platform delivery",
]

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About MayanMedia" title="Story meets strategy">
        We blend cinematic craft with channel-native strategy. From ideation to delivery, our team ensures each asset
        is optimized for the platform and the audience it serves.
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Capabilities" title="What we bring to every project" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c} className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 font-medium">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check size={16} />
              </span>
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8">
            <Target className="h-10 w-10 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To craft compelling stories that captivate, inspire, and drive meaningful results. We partner with brands
              and creators to transform ideas into high-impact visual experiences.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8">
            <Eye className="h-10 w-10 text-amber-600" />
            <h2 className="mt-4 text-2xl font-bold">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To be a trusted creative partner for brands worldwide, known for fusing artistry with strategy and setting
              the standard for cinematic storytelling across digital platforms.
            </p>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
