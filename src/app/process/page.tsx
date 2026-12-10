import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { ProcessSteps } from "@/components/site/process-steps"
import { CtaBanner } from "@/components/site/cta-banner"

export const metadata: Metadata = { title: "Our Process" }

export default function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="Our process" title="From brief to launch">
        A streamlined pipeline that keeps stakeholders aligned and timelines tight.
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <ProcessSteps layout="alternate" />
      </section>
      <CtaBanner />
    </>
  )
}
