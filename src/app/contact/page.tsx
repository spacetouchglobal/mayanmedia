"use client"

import { motion } from "framer-motion"
import { SiteHeader } from "@/components/mayan/site-header"
import { ContactForm } from "@/components/mayan/contact-form"

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <h1 className="text-balance text-4xl font-semibold tracking-tight">Let’s work together</h1>
          <p className="mt-3 text-muted-foreground">
            Tell us about your goals and timeline. We’ll get back within 1–2 business days.
          </p>
        </motion.div>

        <div className="mt-8">
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
