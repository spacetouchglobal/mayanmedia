import { SiteHeader } from "@/components/mayan/site-header"
import { ServiceTemplate } from "@/components/mayan/service-template"

export default function ProductionServices() {
  return (
    <main>
      <SiteHeader />
      <ServiceTemplate
        title="Production Services"
        description="Lean, efficient sets with experienced crew to capture broadcast‑quality footage—on time and on budget."
        bullets={[
          "Creative development & scripting",
          "Crew & equipment",
          "Locations & permits",
          "Casting & talent",
          "On‑set direction",
          "Logistics & call sheets",
        ]}
        imageSrc="/film-production-set-with-camera-lights-director-an.png"
      />
    </main>
  )
}
