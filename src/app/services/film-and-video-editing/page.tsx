import type { Metadata } from "next"
import { ServiceTemplate } from "@/components/site/service-template"
import { services } from "@/lib/site"

const service = services.find((s) => s.href === "/services/film-and-video-editing")!

export const metadata: Metadata = { title: service.title, description: service.description }

export default function FilmAndVideoEditing() {
  return <ServiceTemplate
      title={service.title}
      description={service.description}
      bullets={service.bullets}
      image={service.image}
    />
}
