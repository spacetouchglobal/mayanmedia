import { SiteHeader } from "@/components/mayan/site-header"
import { ServiceTemplate } from "@/components/mayan/service-template"

export default function SocialMediaManagement() {
  return (
    <main>
      <SiteHeader />
      <ServiceTemplate
        title="Social Media Management"
        description="Channel strategy, content planning, creative production, and analytics to grow reach and engagement across Instagram, TikTok, YouTube, and more."
        bullets={[
          "Channel & audience strategy",
          "Monthly content calendars",
          "UGC sourcing & creator briefs",
          "On‑brand copy & community management",
          "Platform‑native versions (Reels/Shorts/TikTok)",
          "Reporting & insights",
        ]}
        imageSrc="/social-media-content-team-planning-storyboard-and-.png"
      />
    </main>
  )
}
