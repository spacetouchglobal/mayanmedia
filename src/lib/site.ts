import { Share2, Film, Clapperboard, Link2, type LucideIcon } from "lucide-react"

export const SITE_NAME = "MayanMedia"
export const PHONE_DISPLAY = "+91-76750 10011"
export const PHONE_TEL = "+917675010011"
export const WHATSAPP_URL = "https://wa.me/917675010011"
export const WHATSAPP_MESSAGE = "Hello MayanMedia, I would like to discuss a project."

// Google Form used by the contact form
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfWaVR-giiZWSucxV2VVhQLyBPumEbJE4i3vNZ55C8RawQ-ow/formResponse"
export const GOOGLE_FORM_FIELDS = {
  name: "entry.106044895",
  email: "entry.1208194014",
  message: "entry.1914010698",
} as const

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export type Service = {
  href: string
  title: string
  short: string
  description: string
  bullets: string[]
  image: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    href: "/services/social-media-management",
    title: "Social Media Management",
    short: "Strategy, calendars, content creation, and analytics to grow your channels.",
    description:
      "Channel strategy, content planning, creative production, and analytics to grow reach and engagement across Instagram, TikTok, YouTube, and more.",
    bullets: [
      "Channel & audience strategy",
      "Monthly content calendars",
      "UGC sourcing & creator briefs",
      "On-brand copy & community management",
      "Platform-native versions (Reels/Shorts/TikTok)",
      "Reporting & insights",
    ],
    image: "/images/service-social-media.svg",
    icon: Share2,
  },
  {
    href: "/services/film-and-video-editing",
    title: "Film & Video Editing",
    short: "Cinematic edits, color, sound, and platform-native versions.",
    description:
      "Cinematic storytelling with sharp pacing, color, and sound. We deliver hero cuts and platform-specific versions optimized for watch-through.",
    bullets: [
      "Edit, pacing, and structure",
      "Color correction & grading",
      "Sound design & mixing",
      "Subtitles & accessibility",
      "Motion graphics & logo stings",
      "Aspect ratio & cut-down exports",
    ],
    image: "/images/service-video-editing.svg",
    icon: Film,
  },
  {
    href: "/services/production-services",
    title: "Production Services",
    short: "Pre-pro through delivery: scripting, crew, locations, and on-set direction.",
    description:
      "Lean, efficient sets with experienced crew to capture broadcast-quality footage—on time and on budget.",
    bullets: [
      "Creative development & scripting",
      "Crew & equipment",
      "Locations & permits",
      "Casting & talent",
      "On-set direction",
      "Logistics & call sheets",
    ],
    image: "/images/service-production.svg",
    icon: Clapperboard,
  },
  {
    href: "/services/brand-integration",
    title: "Brand Integration",
    short: "Partner campaigns, UGC, and creator integrations that feel native.",
    description:
      "Seamless creator and partner integrations that feel native to the audience while hitting brand goals.",
    bullets: [
      "Partner strategy & outreach",
      "Creator sourcing & contracts",
      "Briefs & talking points",
      "Co-production with partners",
      "Brand safety & approvals",
      "Performance tracking",
    ],
    image: "/images/service-brand-integration.svg",
    icon: Link2,
  },
]

export const processSteps = [
  {
    title: "Discovery",
    desc: "We align on goals, brand voice, audience and KPIs to determine the right channels and formats.",
    image: "/images/process-discovery.svg",
  },
  {
    title: "Pre-production",
    desc: "Scripting, shot lists, logistics, and talent ensure production runs smoothly.",
    image: "/images/process-pre-production.svg",
  },
  {
    title: "Production",
    desc: "On-set direction with a lean crew and high quality gear for efficient capture.",
    image: "/images/process-production.svg",
  },
  {
    title: "Editing & Launch",
    desc: "Crisp cuts, color, sound design, and platform-native versions, then go-live.",
    image: "/images/process-editing-launch.svg",
  },
]
