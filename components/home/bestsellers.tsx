"use client"

import Link from "next/link"
import { useRef } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/types"

export function Bestsellers({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir === "left" ? -el.clientWidth * 0.7 : el.clientWidth * 0.7, behavior: "smooth" })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
            Most loved
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-5xl text-primary text-balance">
            Bestsellers
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="rounded-full"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <Link
            href="/catalog"
            className="hidden md:inline-block text-[11px] tracking-[0.18em] uppercase text-foreground hover:text-primary transition-colors"
          >
            View all
          </Link>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar mt-12 -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2"
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="snap-start shrink-0 w-[78%] sm:w-[48%] md:w-[32%] lg:w-[24%]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  )
}
