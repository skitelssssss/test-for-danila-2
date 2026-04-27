"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { useAuthStore } from "@/lib/stores/auth-store"
import { useCartStore } from "@/lib/stores/cart-store"
import { formatPrice } from "@/lib/format"
import { StarRating } from "./star-rating"
import type { Product } from "@/lib/types"

export function ProductCard({ product }: { product: Product }) {
  const [hover, setHover] = useState(false)
  const isFavorite = useAuthStore((s) => s.favorites.includes(product.id))
  const toggleFavorite = useAuthStore((s) => s.toggleFavorite)
  const addItem = useCartStore((s) => s.addItem)

  const secondaryImage = product.images[1] || product.images[0]
  const primaryImage = product.images[0]

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const variant = product.variants[0]
    addItem({
      productId: product.id,
      variantId: variant.id,
      quantity: 1,
      price: variant.price,
      _name: product.name,
      _volume: variant.volume,
      _image: product.images[0],
      _slug: product.slug,
    })
    toast.success(`${product.name} added to bag`)
  }

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(product.id)
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {/* Badges */}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-info-soft text-info-foreground px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-accent-soft text-accent-foreground px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase">
              Bestseller
            </span>
          )}
          {!product.inStock && (
            <span className="bg-foreground text-background px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase">
              Sold out
            </span>
          )}
        </div>

        {/* Favorite */}
        <button
          type="button"
          onClick={handleFav}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/85 backdrop-blur text-foreground hover:bg-background transition-colors"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isFavorite ? "fill-accent text-accent" : ""
            }`}
            strokeWidth={1.5}
          />
        </button>

        {/* Images */}
        <Image
          src={primaryImage || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={`object-cover transition-opacity duration-700 ${
            hover && secondaryImage !== primaryImage ? "opacity-0" : "opacity-100"
          }`}
        />
        {secondaryImage !== primaryImage && (
          <Image
            src={secondaryImage || "/placeholder.svg"}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className={`object-cover transition-opacity duration-700 ${
              hover ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Hover add-to-bag */}
        <div
          className={`absolute inset-x-3 bottom-3 z-10 transition-all duration-300 ${
            hover ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className="block w-full bg-primary py-3 text-center text-[11px] tracking-[0.16em] uppercase text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {product.inStock ? "Quick add" : "Sold out"}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-start gap-1.5">
        <StarRating rating={product.rating} />
        <h3 className="font-serif text-lg leading-snug text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground">{product.subtitle}</p>
        <p className="mt-1 text-sm font-medium text-foreground">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}
