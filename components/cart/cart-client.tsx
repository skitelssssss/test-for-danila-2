"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { ShoppingBag } from "lucide-react"
import { useCartStore } from "@/lib/stores/cart-store"
import { useAuthStore } from "@/lib/stores/auth-store"
import { MOCK_PROMO_CODES } from "@/lib/data"
import { formatPrice } from "@/lib/format"
import { useRouter } from "next/navigation"

const SHIPPING_THRESHOLD = 150
const SHIPPING_FEE = 12

export function CartClient() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const promoCode = useCartStore((s) => s.promoCode)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const applyPromo = useCartStore((s) => s.applyPromo)
  const subtotal = useCartStore((s) => s.subtotal())
  const user = useAuthStore((s) => s.user)

  const [promoInput, setPromoInput] = useState("")

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24">
        <Empty className="border border-dashed border-border py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-muted">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
            </EmptyMedia>
            <EmptyTitle className="font-serif text-3xl text-primary">
              Your bag is empty
            </EmptyTitle>
            <EmptyDescription>
              Begin a ritual — explore our collection of botanical formulations.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button asChild className="h-11 rounded-none px-8 tracking-[0.14em] uppercase text-xs">
              <Link href="/catalog">Explore the collection</Link>
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  const promo = promoCode ? MOCK_PROMO_CODES[promoCode] : null
  const discount = promo ? Math.round(subtotal * (promo.discountPct / 100)) : 0
  const shipping = subtotal - discount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = Math.max(0, subtotal - discount + shipping)

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    const code = promoInput.trim().toUpperCase()
    if (!code) return
    if (MOCK_PROMO_CODES[code]) {
      applyPromo(code)
      toast.success(`Promo applied: ${MOCK_PROMO_CODES[code].label}`)
      setPromoInput("")
    } else {
      toast.error("Invalid promo code")
    }
  }

  const handleCheckout = () => {
    if (!user) {
      toast.info("Please sign in to complete your order")
      router.push("/auth?redirect=/cart")
      return
    }
    toast.success("Order placed — thank you!")
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <header className="border-b border-border pb-8">
        <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
          Your bag
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl text-primary">
          Shopping bag
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {items.length} {items.length === 1 ? "item" : "items"} in your bag
        </p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px]">
        {/* Items */}
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li
              key={`${item.productId}-${item.variantId}`}
              className="grid grid-cols-[100px_1fr_auto] gap-4 py-6 md:grid-cols-[120px_1fr_auto] md:gap-6 md:py-8"
            >
              <Link
                href={`/product/${item._slug}`}
                className="relative aspect-square overflow-hidden bg-muted"
              >
                <Image
                  src={item._image || "/placeholder.svg"}
                  alt={item._name}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-col justify-between">
                <div>
                  <Link
                    href={`/product/${item._slug}`}
                    className="font-serif text-lg text-primary hover:underline underline-offset-4"
                  >
                    {item._name}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">{item._volume}</p>
                  <p className="mt-2 text-sm text-foreground">{formatPrice(item.price)}</p>
                </div>

                <div className="mt-3 flex items-center border border-border self-start">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.productId, item.variantId, item.quantity - 1)
                    }
                    className="flex h-9 w-9 items-center justify-center hover:bg-muted"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-9 text-center text-sm tabular-nums">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.productId, item.variantId, item.quantity + 1)
                    }
                    className="flex h-9 w-9 items-center justify-center hover:bg-muted"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end justify-between gap-3">
                <button
                  type="button"
                  onClick={() => removeItem(item.productId, item.variantId)}
                  aria-label="Remove item"
                  className="text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="font-serif text-lg text-primary">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside>
          <div className="lg:sticky lg:top-32 border border-border bg-muted/30 p-8">
            <h2 className="font-serif text-2xl text-primary">Order summary</h2>

            {/* Promo code */}
            <form onSubmit={handleApplyPromo} className="mt-6">
              <p className="text-[11px] tracking-[0.18em] uppercase text-foreground">
                Promo code
              </p>
              <div className="mt-3 flex gap-2">
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  className="h-11 rounded-none border-foreground/30 bg-background"
                />
                <Button type="submit" variant="outline" className="h-11 rounded-none px-5 text-xs tracking-[0.14em] uppercase">
                  Apply
                </Button>
              </div>
              {promo && (
                <div className="mt-3 flex items-center justify-between bg-info-soft px-3 py-2 text-xs">
                  <span className="text-info-foreground">{promo.label}</span>
                  <button
                    type="button"
                    onClick={() => applyPromo(null)}
                    className="text-info-foreground/70 hover:text-info-foreground"
                    aria-label="Remove promo code"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              <p className="mt-2 text-[11px] text-muted-foreground">
                Try <span className="font-medium">WELCOME10</span> or <span className="font-medium">RITUAL15</span>
              </p>
            </form>

            <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              {discount > 0 && (
                <Row
                  label="Discount"
                  value={`− ${formatPrice(discount)}`}
                  emphasize="accent"
                />
              )}
              <Row
                label="Shipping"
                value={shipping === 0 ? "Free" : formatPrice(shipping)}
              />
            </div>

            <div className="mt-6 flex items-end justify-between border-t border-border pt-6">
              <span className="text-[11px] tracking-[0.18em] uppercase text-foreground">
                Total
              </span>
              <span className="font-serif text-3xl text-primary">{formatPrice(total)}</span>
            </div>

            <Button
              onClick={handleCheckout}
              className="mt-8 h-12 w-full rounded-none tracking-[0.14em] uppercase text-xs"
            >
              {user ? "Proceed to checkout" : "Sign in to checkout"}
            </Button>

            <Button
              asChild
              variant="ghost"
              className="mt-3 h-11 w-full rounded-none tracking-[0.14em] uppercase text-xs hover:bg-transparent hover:underline underline-offset-4"
            >
              <Link href="/catalog">Continue shopping</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Row({
  label,
  value,
  emphasize,
}: {
  label: string
  value: string
  emphasize?: "accent"
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={emphasize === "accent" ? "text-primary font-medium" : "text-foreground"}>
        {value}
      </span>
    </div>
  )
}
