import { Suspense } from "react"
import { CatalogClient } from "@/components/catalog/catalog-client"
import { getProducts } from "@/lib/data"

export const metadata = {
  title: "Catalogue — Maison Botanique",
}

export default function CatalogPage() {
  const products = getProducts()
  return (
    <Suspense fallback={null}>
      <CatalogClient products={products} />
    </Suspense>
  )
}
