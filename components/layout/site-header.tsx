"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Heart, Search, ShoppingBag, User, Menu } from "lucide-react"
import { useCartStore } from "@/lib/stores/cart-store"
import { useAuthStore } from "@/lib/stores/auth-store"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const NAV = [
  { href: "/catalog", label: "Catalogue" },
  { href: "/catalog?category=face", label: "Face" },
  { href: "/catalog?category=body", label: "Body" },
  { href: "/catalog?category=hair", label: "Hair" },
  { href: "/catalog?category=rituals", label: "Rituals" },
]

export function SiteHeader() {
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const totalQuantity = useCartStore((s) => s.totalQuantity())
  const favoritesCount = useAuthStore((s) => s.favorites.length)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border/60 backdrop-blur transition-colors ${
        scrolled ? "bg-background/95" : "bg-background/80"
      }`}
    >
      {/* Announcement bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-2 text-center text-xs tracking-[0.18em] uppercase">
          Complimentary shipping on orders over $150
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 md:py-6">
        {/* Mobile nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden -ml-2" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[85%] max-w-sm">
            <SheetHeader>
              <SheetTitle className="font-serif text-2xl">Maison Botanique</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-sm px-3 py-3 text-sm tracking-wide hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-4 h-px bg-border" />
              <Link
                href="/auth"
                className="rounded-sm px-3 py-3 text-sm tracking-wide hover:bg-muted"
              >
                Account
              </Link>
              <Link
                href="/profile"
                className="rounded-sm px-3 py-3 text-sm tracking-wide hover:bg-muted"
              >
                Profile
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-2 leading-none">
          <span className="font-serif text-xl md:text-2xl tracking-wide text-primary">
            Maison Botanique
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] tracking-[0.12em] uppercase text-foreground/80 hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search" className="hidden sm:inline-flex">
            <Search className="h-4 w-4" />
          </Button>
          <Button asChild variant="ghost" size="icon" aria-label="Account">
            <Link href="/auth">
              <User className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" aria-label="Favorites" className="relative">
            <Link href="/profile?tab=favorites">
              <Heart className="h-4 w-4" />
              {mounted && favoritesCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
                  {favoritesCount}
                </span>
              )}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" aria-label="Cart" className="relative">
            <Link href="/cart">
              <ShoppingBag className="h-4 w-4" />
              {mounted && totalQuantity > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {totalQuantity}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
