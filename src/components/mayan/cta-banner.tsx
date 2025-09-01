import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col items-center justify-between gap-4 rounded-lg border border-border bg-card p-6 text-center md:flex-row md:text-left">
        <div>
          <h3 className="text-balance text-2xl font-semibold tracking-tight">Ready to create something cinematic?</h3>
          <p className="mt-1 text-muted-foreground">
            Tell us about your goals and we’ll design a plan across production and social.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/services">
            <Button variant="secondary">Explore services</Button>
          </Link>
          <Link href="/#contact">
            <Button>Get a quote</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
