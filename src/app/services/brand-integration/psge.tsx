import { SiteHeader } from "@/components/mayan/site-header"
import { ServiceTemplate } from "@/components/mayan/service-template"

export default function BrandIntegration() {
  return (
    <main>
      <SiteHeader />
      <ServiceTemplate
        title="Brand Integration"
        description="Seamless creator and partner integrations that feel native to the audience while hitting brand goals."
        bullets={[
          "Partner strategy & outreach",
          "Creator sourcing & contracts",
          "Briefs & talking points",
          "Co‑production with partners",
          "Brand safety & approvals",
          "Performance tracking",
        ]}
        imageSrc="/brand-collaboration-with-influencers-filming-lifes.png"
      />
    </main>
  )
}
