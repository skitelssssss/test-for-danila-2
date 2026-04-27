"use client"

import { Heart, Minus, Plus } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useCartStore } from "@/lib/stores/cart-store"
import { useAuthStore } from "@/lib/stores/auth-store"
import { formatPrice } from "@/lib/format"
import { StarRating } from "./star-rating"
import type { Product } from "@/lib/types"

export function ProductInfo({ product }: { product: Product }) {
  const router = useRouter()
  const [variantId, setVariantId] = useState(product.variants[0].id)
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((s) => s.addItem)
  const isFavorite = useAuthStore((s) => s.favorites.includes(product.id))
  const toggleFavorite = useAuthStore((s) => s.toggleFavorite)

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]

  const addToCart = () => {
    addItem({
      productId: product.id,
      variantId: variant.id,
      quantity,
      price: variant.price,
      _name: product.name,
      _volume: variant.volume,
      _image: product.images[0],
      _slug: product.slug,
    })
    toast.success(`${product.name} added to bag`)
  }

  const buyNow = () => {
    addToCart()
    router.push("/cart")
  }

  return (
    <div className="flex flex-col">
      <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
        {categoryLabel(product.category)}
      </p>
      <h1 className="mt-3 font-serif text-3xl md:text-4xl text-primary text-balance">
        {product.name}
      </h1>
      <p className="mt-2 text-base text-muted-foreground italic">{product.subtitle}</p>

      <div className="mt-5 flex items-center gap-4">
        <StarRating rating={product.rating} size="md" showNumber />
        <span className="text-xs text-muted-foreground">
          ({product.reviewsCount} reviews)
        </span>
      </div>

      <p className="mt-6 font-serif text-3xl text-primary">{formatPrice(variant.price)}</p>
      <p
        className={`mt-2 text-xs tracking-[0.14em] uppercase ${
          product.inStock ? "text-primary" : "text-destructive"
        }`}
      >
        {product.inStock ? "In stock" : "Sold out"}
      </p>

      {/* Variants */}
      {product.variants.length > 0 && (
        <div className="mt-8">
          <p className="text-[11px] tracking-[0.18em] uppercase text-foreground">
            Volume
          </p>
          <RadioGroup
            value={variantId}
            onValueChange={setVariantId}
            className="mt-3 flex flex-wrap gap-3"
          >
            {product.variants.map((v) => (
              <div key={v.id} className="relative">
                <RadioGroupItem id={`v-${v.id}`} value={v.id} className="peer sr-only" />
                <Label
                  htmlFor={`v-${v.id}`}
                  className="flex cursor-pointer items-center gap-2 border border-border px-5 py-3 text-sm transition-colors hover:border-foreground/60 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-muted"
                >
                  <span>{v.volume}</span>
                  <span className="text-muted-foreground">{formatPrice(v.price)}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Quantity */}
      <div className="mt-8 flex items-center gap-4">
        <p className="text-[11px] tracking-[0.18em] uppercase text-foreground">Quantity</p>
        <div className="flex items-center border border-border">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center hover:bg-muted transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-12 text-center text-sm tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-11 w-11 items-center justify-center hover:bg-muted transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-10 flex flex-col gap-3">
        <div className="flex gap-3">
          <Button
            onClick={addToCart}
            disabled={!product.inStock}
            className="h-12 flex-1 rounded-none tracking-[0.14em] uppercase text-xs"
          >
            Add to bag
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => toggleFavorite(product.id)}
            aria-label="Toggle favorite"
            className="h-12 w-12 rounded-none border-foreground/30"
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? "fill-accent text-accent" : ""}`}
              strokeWidth={1.5}
            />
          </Button>
        </div>
        <Button
          onClick={buyNow}
          disabled={!product.inStock}
          variant="outline"
          className="h-12 rounded-none border-foreground/30 tracking-[0.14em] uppercase text-xs hover:bg-foreground hover:text-background"
        >
          Buy in one click
        </Button>
      </div>

      {/* Reassurance */}
      <ul className="mt-10 space-y-3 border-t border-border pt-8 text-sm text-muted-foreground">
        <li>Complimentary shipping on orders over $150</li>
        <li>Sample with every order</li>
        <li>30-day return policy</li>
      </ul>
    </div>
  )
}

function categoryLabel(c: Product["category"]): string {
  switch (c) {
    case "face":
      return "Face Care"
    case "body":
      return "Body Care"
    case "hair":
      return "Hair Care"
    case "rituals":
      return "Rituals"
  }
}
