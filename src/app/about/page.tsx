// "use client"

import { SiteHeader } from "@/components/mayan/site-header";

// import { motion } from "framer-motion"
// import { SiteHeader } from "@/components/mayan/site-header"

// export default function AboutPage() {
//   return (
//     <main>
//       <SiteHeader />
//       <section className="mx-auto max-w-6xl px-4 py-16">
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.45 }}
//           className="max-w-3xl"
//         >
//           <h1 className="text-balance text-4xl font-semibold tracking-tight">About MayanMedia</h1>
//           <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
//             We’re a nimble media company focused on high‑impact creative. From strategy through delivery, our team
//             brings together social expertise, production discipline, and editorial craft to tell stories that perform.
//           </p>
//           <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
//             We partner with founders and marketing teams to ship consistent, high‑quality content—launch films,
//             evergreen content engines, and brand integrations that feel organic and on‑brand.
//           </p>
//         </motion.div>
//       </section>
//     </main>
//   )
// }


export default function About() {
  return (
    <main>
         <SiteHeader />
   
    <section id="about" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
          {/* Story + Strategy */}
          <div>
            <h3 className="text-balance font-sans text-2xl font-semibold md:text-3xl">
              Story meets strategy
            </h3>
            <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground md:text-base">
              We blend cinematic craft with channel-native strategy. From ideation to delivery, our team ensures
              each asset is optimized for the platform and the audience it serves.
            </p>
          </div>

          {/* Core Capabilities */}
          <div className="rounded-lg border border-border bg-muted p-4">
            <ul className="grid grid-cols-1 gap-3 text-sm text-foreground md:grid-cols-2">
              <li>• Campaign planning</li>
              <li>• Script development</li>
              <li>• On-set production</li>
              <li>• Editorial & color</li>
              <li>• Motion graphics</li>
              <li>• Multi-platform delivery</li>
            </ul>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <h4 className="text-xl font-semibold">Our Mission</h4>
            <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground md:text-base">
              To craft compelling stories that captivate, inspire, and drive meaningful results. We partner with
              brands and creators to transform ideas into high-impact visual experiences.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold">Our Vision</h4>
            <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground md:text-base">
              To be a trusted creative partner for brands worldwide, known for fusing artistry with strategy and
              setting the standard for cinematic storytelling across digital platforms.
            </p>
          </div>
        </div>
      </div>
    </section>
     </main>
  )
}
