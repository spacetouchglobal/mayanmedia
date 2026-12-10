const items = [
  "Social Media Management",
  "Film & Video Editing",
  "Production Services",
  "Brand Integration",
  "Campaign Planning",
  "Script Development",
  "Motion Graphics",
  "Multi-platform Delivery",
]

export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-b border-border bg-muted py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-10 text-lg font-bold text-slate-500/80">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {t}
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-teal-500 to-amber-500" />
          </span>
        ))}
      </div>
    </div>
  )
}
