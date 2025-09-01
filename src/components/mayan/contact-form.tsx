"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    // In a real app, post to an API route. Here we simulate success.
    setTimeout(() => {
      setStatus("sent")
    }, 900)
  }

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-4">
        <h3 className="font-sans text-2xl font-semibold md:text-3xl">Let’s create something great</h3>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          Tell us about your project and goals. We’ll get back within 1–2 business days.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-lg border border-border bg-card p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Jane Doe" required className="bg-input" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="jane@mayanmedia.com"
                required
                className="bg-input"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Project details</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="What are you looking to create?"
              required
              className="bg-input"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:opacity-90"
              disabled={status !== "idle"}
              aria-live="polite"
            >
              {status === "idle" && "Send message"}
              {status === "sending" && "Sending…"}
              {status === "sent" && "Sent!"}
            </Button>
            {/* <span className="text-sm text-muted-foreground">
              Or email us at{" "}
              <a
                className="text-accent underline decoration-accent/40 underline-offset-4"
                href="mailto:hello@mayanmedia.com"
              >
                hello@mayanmedia.com
              </a>
            </span> */}
          </div>
        </form>
      </div>
    </section>
  )
}
