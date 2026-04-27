import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CATEGORIES } from "@/lib/data"

export function Categories() {
  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
              Categories
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-5xl text-primary text-balance">
              Curated by gesture
            </h2>
          </div>
          <Link
            href="/catalog"
            className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-foreground hover:text-primary transition-colors"
          >
            View all <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/catalog?category=${c.id}`}
              className="group relative block aspect-[4/5] overflow-hidden bg-background"
            >
              <Image
                src={c.image || "/placeholder.svg"}
                alt={c.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-serif text-2xl text-background">{c.name}</h3>
                <p className="mt-1 text-xs tracking-wide text-background/85">{c.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-background opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  Explore <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
