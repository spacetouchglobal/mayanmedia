import type { Metadata } from "next"
import { ServiceTemplate } from "@/components/site/service-template"
import { services } from "@/lib/site"

const service = services.find((s) => s.href === "/services/production-services")!

export const metadata: Metadata = { title: service.title, description: service.description }

export default function ProductionServices() {
  return <ServiceTemplate
      title={service.title}
      description={service.description}
      bullets={service.bullets}
      image={service.image}
    />
}
