"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { CATEGORIES } from "@/lib/data"
import type { ProductCategoryId } from "@/lib/types"

export interface FilterState {
  categories: ProductCategoryId[]
  priceRange: [number, number]
  inStockOnly: boolean
}

const PRICE_MIN = 0
const PRICE_MAX = 250

export const DEFAULT_FILTERS: FilterState = {
  categories: [],
  priceRange: [PRICE_MIN, PRICE_MAX],
  inStockOnly: false,
}

export function Filters({
  value,
  onChange,
}: {
  value: FilterState
  onChange: (next: FilterState) => void
}) {
  const toggleCategory = (id: ProductCategoryId) => {
    const next = value.categories.includes(id)
      ? value.categories.filter((c) => c !== id)
      : [...value.categories, id]
    onChange({ ...value, categories: next })
  }

  return (
    <div className="space-y-10">
      {/* Category */}
      <FilterSection title="Category">
        <div className="space-y-3">
          {CATEGORIES.map((c) => (
            <div key={c.id} className="flex items-center gap-3">
              <Checkbox
                id={`cat-${c.id}`}
                checked={value.categories.includes(c.id)}
                onCheckedChange={() => toggleCategory(c.id)}
              />
              <Label
                htmlFor={`cat-${c.id}`}
                className="text-sm font-normal text-foreground cursor-pointer"
              >
                {c.name}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price">
        <div className="space-y-5 pt-1">
          <Slider
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={5}
            value={value.priceRange}
            onValueChange={(v) =>
              onChange({ ...value, priceRange: [v[0], v[1]] as [number, number] })
            }
            className="mt-2"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>${value.priceRange[0]}</span>
            <span>${value.priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability">
        <div className="flex items-center gap-3">
          <Checkbox
            id="in-stock"
            checked={value.inStockOnly}
            onCheckedChange={(v) => onChange({ ...value, inStockOnly: !!v })}
          />
          <Label htmlFor="in-stock" className="text-sm font-normal cursor-pointer">
            In stock only
          </Label>
        </div>
      </FilterSection>

      <button
        type="button"
        onClick={() => onChange(DEFAULT_FILTERS)}
        className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
      >
        Reset filters
      </button>
    </div>
  )
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-foreground">
        {title}
      </h3>
      <div className="mt-5">{children}</div>
    </div>
  )
}
