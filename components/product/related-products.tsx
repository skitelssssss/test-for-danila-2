import { ProductCard } from "./product-card"
import type { Product } from "@/lib/types"

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null
  return (
    <section className="mt-24 border-t border-border pt-16">
      <h2 className="font-serif text-2xl md:text-3xl text-primary text-balance">
        You may also love
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
