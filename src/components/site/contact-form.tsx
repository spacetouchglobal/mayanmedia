"use client"

import type React from "react"
import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { GOOGLE_FORM_FIELDS, GOOGLE_FORM_URL } from "@/lib/site"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus("sending")
    try {
      const body = new URLSearchParams({
        [GOOGLE_FORM_FIELDS.name]: String(data.get("name") ?? ""),
        [GOOGLE_FORM_FIELDS.email]: String(data.get("email") ?? ""),
        [GOOGLE_FORM_FIELDS.message]: String(data.get("message") ?? ""),
      })
      // Google Forms doesn't send CORS headers, so use no-cors; the response is opaque but the entry is saved.
      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      })
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-border bg-card p-10 text-center shadow-xl shadow-teal-900/10">
        <CheckCircle2 className="h-14 w-14 text-teal-600" />
        <h3 className="mt-4 text-2xl font-bold">Message sent!</h3>
        <p className="mt-2 text-muted-foreground">Thanks for reaching out. We’ll get back to you soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-primary hover:underline">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-teal-900/10 md:p-8"
    >
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" placeholder="Your name" required className="h-12 rounded-xl border-slate-300 bg-white shadow-none focus-visible:border-teal-500 focus-visible:ring-teal-500/20" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required className="h-12 rounded-xl border-slate-300 bg-white shadow-none focus-visible:border-teal-500 focus-visible:ring-teal-500/20" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Project details</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="What are you looking to create?"
          required
          className="min-h-36 rounded-xl border-slate-300 bg-white shadow-none focus-visible:border-teal-500 focus-visible:ring-teal-500/20"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition-all hover:-translate-y-0.5 disabled:opacity-60"
        aria-live="polite"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="text-center text-sm text-destructive">
          Something went wrong. Please check your connection and try again.
        </p>
      )}
    </form>
  )
}
