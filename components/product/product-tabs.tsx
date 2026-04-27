"use client"

import { useEffect, useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StarRating } from "./star-rating"
import type { Product } from "@/lib/types"

const SAMPLE_REVIEWS = [
  { name: "Eleanor V.", rating: 5, text: "A genuinely transformative product. My skin has never looked more even." },
  { name: "Camille D.", rating: 5, text: "The texture is exquisite — and the bottle is a small object of art." },
  { name: "Sofia M.", rating: 4, text: "Lovely, although I wish the dropper held slightly more. Effective formulation." },
]

export function ProductTabs({ product }: { product: Product }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const sections = [
    { id: "description", title: "Description", content: product.description },
    { id: "ingredients", title: "Ingredients", content: product.ingredients },
    { id: "usage", title: "How to use", content: product.usage },
    { id: "reviews", title: `Reviews (${product.reviewsCount})`, content: null as string | null },
  ]

  if (isMobile) {
    return (
      <div className="mt-16 border-t border-border">
        <Accordion type="single" collapsible defaultValue="description">
          {sections.map((s) => (
            <AccordionItem key={s.id} value={s.id} className="border-b border-border">
              <AccordionTrigger className="py-5 text-[12px] tracking-[0.18em] uppercase text-foreground hover:no-underline">
                {s.title}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">
                {s.id === "reviews" ? <ReviewsList /> : s.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    )
  }

  return (
    <div className="mt-20 border-t border-border pt-12">
      <Tabs defaultValue="description">
        <TabsList className="bg-transparent gap-8 p-0 h-auto justify-start border-b border-border w-full rounded-none">
          {sections.map((s) => (
            <TabsTrigger
              key={s.id}
              value={s.id}
              className="rounded-none border-b-2 border-transparent bg-transparent px-0 pb-4 text-[11px] tracking-[0.18em] uppercase shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent"
            >
              {s.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {sections.map((s) => (
          <TabsContent key={s.id} value={s.id} className="pt-10">
            {s.id === "reviews" ? (
              <ReviewsList />
            ) : (
              <p className="max-w-3xl text-base leading-relaxed text-foreground/85">
                {s.content}
              </p>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function ReviewsList() {
  return (
    <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
      {SAMPLE_REVIEWS.map((r, i) => (
        <li key={i} className="flex flex-col gap-3">
          <StarRating rating={r.rating} />
          <p className="text-sm leading-relaxed text-foreground/85">"{r.text}"</p>
          <p className="text-xs tracking-wide text-muted-foreground">— {r.name}</p>
        </li>
      ))}
    </ul>
  )
}
