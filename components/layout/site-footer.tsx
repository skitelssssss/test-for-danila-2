"use client"

import Link from "next/link"
import { useState } from "react"
import { Instagram, Facebook, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export function SiteFooter() {
  const [email, setEmail] = useState("")

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email")
      return
    }
    toast.success("Welcome to the Maison")
    setEmail("")
  }

  return (
    <footer className="mt-24 border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16">
        {/* Newsletter */}
        <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-16">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-balance text-primary">
              Letters from the Maison
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Receive seasonal rituals, limited editions, and quiet stories from our
              apothecary — delivered with care, never with noise.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full items-center gap-2">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="h-12 rounded-none border-foreground/30 bg-transparent text-sm placeholder:text-muted-foreground focus-visible:border-primary"
              aria-label="Email address"
            />
            <Button type="submit" className="h-12 rounded-none px-6 tracking-[0.14em] uppercase text-xs">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="my-12 h-px bg-border" />

        {/* Link grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <FooterColumn
            title="Shop"
            links={[
              { href: "/catalog?category=face", label: "Face" },
              { href: "/catalog?category=body", label: "Body" },
              { href: "/catalog?category=hair", label: "Hair" },
              { href: "/catalog?category=rituals", label: "Rituals" },
            ]}
          />
          <FooterColumn
            title="The House"
            links={[
              { href: "#", label: "Our Story" },
              { href: "#", label: "Sustainability" },
              { href: "#", label: "Journal" },
              { href: "#", label: "Boutiques" },
            ]}
          />
          <FooterColumn
            title="Care"
            links={[
              { href: "#", label: "Customer Service" },
              { href: "#", label: "Shipping & Returns" },
              { href: "#", label: "FAQ" },
              { href: "#", label: "Contact" },
            ]}
          />
          <FooterColumn
            title="Account"
            links={[
              { href: "/auth", label: "Sign in" },
              { href: "/auth?mode=register", label: "Create account" },
              { href: "/profile", label: "My profile" },
              { href: "/profile?tab=orders", label: "Orders" },
            ]}
          />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
          <p className="text-xs tracking-[0.12em] uppercase text-muted-foreground">
            © {new Date().getFullYear()} Maison Botanique — Crafted in Provence
          </p>
          <div className="flex items-center gap-3">
            <SocialLink href="#" label="Instagram">
              <Instagram className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="#" label="Facebook">
              <Facebook className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="#" label="YouTube">
              <Youtube className="h-4 w-4" />
            </SocialLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string }[]
}) {
  return (
    <div>
      <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-foreground">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
    >
      {children}
    </Link>
  )
}
