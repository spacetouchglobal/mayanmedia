"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-colors",
        scrolled && "border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      )}
      aria-label="Site Header"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label="MayanMedia Home">
          <span className="inline-block rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            Mayan
          </span>
          <span className="font-sans text-lg font-semibold tracking-tight">Media</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <Link href="/services" className="text-sm text-foreground/80 transition-colors hover:text-foreground">
            Services
          </Link>
          <Link href="/about" className="text-sm text-foreground/80 transition-colors hover:text-foreground">
            About
          </Link>
          <Link href="/contact" className="text-sm text-foreground/80 transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="bg-primary text-primary-foreground hover:opacity-90">
            <Link href="/contact">Get in touch</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
