export function About() {
  return (
    <section id="about" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-balance font-sans text-2xl font-semibold md:text-3xl">Story meets strategy</h3>
            <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground md:text-base">
              We blend cinematic craft with channel‑native strategy. From ideation to delivery, our team ensures each
              asset is optimized for the platform and the audience it serves.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-muted p-4">
            <ul className="grid grid-cols-1 gap-3 text-sm text-foreground md:grid-cols-2">
              <li>• Campaign planning</li>
              <li>• Script development</li>
              <li>• On‑set production</li>
              <li>• Editorial & color</li>
              <li>• Motion graphics</li>
              <li>• Multi‑platform delivery</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
