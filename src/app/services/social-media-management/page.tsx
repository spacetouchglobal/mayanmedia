import type { Metadata } from "next"
import { ServiceTemplate } from "@/components/site/service-template"
import { services } from "@/lib/site"

const service = services.find((s) => s.href === "/services/social-media-management")!

export const metadata: Metadata = { title: service.title, description: service.description }

export default function SocialMediaManagement() {
  return <ServiceTemplate
      title={service.title}
      description={service.description}
      bullets={service.bullets}
      image={service.image}
    />
}
