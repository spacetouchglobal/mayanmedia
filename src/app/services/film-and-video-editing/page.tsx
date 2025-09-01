import { SiteHeader } from "@/components/mayan/site-header"
import { ServiceTemplate } from "@/components/mayan/service-template"

export default function FilmAndVideoEditing() {
  return (
    <main>
      <SiteHeader />
      <ServiceTemplate
        title="Film & Video Editing"
        description="Cinematic storytelling with sharp pacing, color, and sound. We deliver hero cuts and platform‑specific versions optimized for watch‑through."
        bullets={[
          "Edit, pacing, and structure",
          "Color correction & grading",
          "Sound design & mixing",
          "Subtitles & accessibility",
          "Motion graphics & logo stings",
          "Aspect ratio & cut‑down exports",
        ]}
        imageSrc="/video-editing-timeline-color-grading-studio-screen.png"
      />
    </main>
  )
}
