import type { ReactNode } from "react"

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="hero-bg relative isolate overflow-hidden text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal-300">
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">{children}</p>}
      </div>
    </section>
  )
}
