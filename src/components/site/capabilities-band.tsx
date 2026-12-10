import { Check } from "lucide-react"

const capabilities = [
  "Campaign planning",
  "Script development",
  "On-set production",
  "Editorial & color",
  "Motion graphics",
  "Multi-platform delivery",
]

export function CapabilitiesBand() {
  return (
    <section className="hero-bg mt-24 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-300">What we bring</span>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Craft and strategy, end to end
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li
              key={c}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 font-medium backdrop-blur transition-colors hover:bg-white/10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-400/20 text-teal-300">
                <Check size={16} />
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
