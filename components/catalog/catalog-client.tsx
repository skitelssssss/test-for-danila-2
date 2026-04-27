"use client"

import { useMemo, useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { ProductCard } from "@/components/product/product-card"
import { Filters, DEFAULT_FILTERS, type FilterState } from "./filters"
import type { Product, ProductCategoryId } from "@/lib/types"

type SortKey = "popularity" | "price-asc" | "price-desc" | "newest"

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "popularity", label: "Popularity" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
]

const PAGE_SIZE = 8

export function CatalogClient({ products }: { products: Product[] }) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialCategory = searchParams.get("category") as ProductCategoryId | null

  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    categories: initialCategory ? [initialCategory] : [],
  })
  const [sort, setSort] = useState<SortKey>("popularity")
  const [page, setPage] = useState(1)

  // sync category from URL changes
  useEffect(() => {
    const cat = searchParams.get("category") as ProductCategoryId | null
    setFilters((prev) => ({
      ...prev,
      categories: cat ? [cat] : prev.categories,
    }))
    setPage(1)
  }, [searchParams])

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false
      if (filters.inStockOnly && !p.inStock) return false
      return true
    })

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case "newest":
        list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew))
        break
      case "popularity":
      default:
        list = [...list].sort((a, b) => b.rating * b.reviewsCount - a.rating * a.reviewsCount)
    }

    return list
  }, [products, filters, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const updateFilters = (next: FilterState) => {
    setFilters(next)
    setPage(1)
    // sync first category to URL for shareability
    const cat = next.categories[0]
    const params = new URLSearchParams(searchParams.toString())
    if (cat) params.set("category", cat)
    else params.delete("category")
    router.replace(`/catalog${params.toString() ? `?${params}` : ""}`, { scroll: false })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <header className="flex flex-col gap-3 border-b border-border pb-10">
        <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
          Catalogue
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-primary text-balance">
          The Collection
        </h1>
        <p className="max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground">
          Browse the entire library of formulations — refine by gesture, price, or availability.
        </p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[260px_1fr]">
        {/* Desktop filters */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <Filters value={filters} onChange={updateFilters} />
          </div>
        </aside>

        <section>
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 pb-6">
            <div className="flex items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden h-10 rounded-none">
                    <SlidersHorizontal className="h-4 w-4" />
                    <span className="ml-2 text-xs tracking-[0.14em] uppercase">Filters</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[88%] max-w-sm overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle className="font-serif text-2xl">Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    <Filters value={filters} onChange={updateFilters} />
                  </div>
                </SheetContent>
              </Sheet>
              <p className="text-xs tracking-wide text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
              </p>
            </div>

            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="h-10 w-[200px] rounded-none border-foreground/30 bg-transparent text-xs tracking-[0.14em] uppercase">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value} className="text-sm">
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grid */}
          {paged.length === 0 ? (
            <div className="border border-dashed border-border py-24 text-center">
              <p className="font-serif text-2xl text-primary">No products match your filters</p>
              <p className="mt-3 text-sm text-muted-foreground">Try adjusting your selection.</p>
              <Button
                variant="outline"
                onClick={() => updateFilters(DEFAULT_FILTERS)}
                className="mt-6 h-10 rounded-none"
              >
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-6">
              {paged.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination className="mt-16">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      setPage(Math.max(1, currentPage - 1))
                    }}
                    aria-disabled={currentPage === 1}
                    className={currentPage === 1 ? "pointer-events-none opacity-40" : ""}
                  />
                </PaginationItem>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink
                      href="#"
                      isActive={currentPage === i + 1}
                      onClick={(e) => {
                        e.preventDefault()
                        setPage(i + 1)
                      }}
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      setPage(Math.min(totalPages, currentPage + 1))
                    }}
                    aria-disabled={currentPage === totalPages}
                    className={
                      currentPage === totalPages ? "pointer-events-none opacity-40" : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </section>
      </div>
    </div>
  )
}
