import { Droplets, Sun, Sparkles, Leaf } from "lucide-react"
import { PROTOCOLS } from "@/lib/data"

const ICONS = {
  hydration: Droplets,
  radiance: Sun,
  firming: Sparkles,
  soothing: Leaf,
} as const

export function Protocols() {
  return (
    <section id="protocols" className="mx-auto max-w-7xl px-4 py-24">
      <div className="flex flex-col items-center text-center">
        <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
          Skincare protocols
        </p>
        <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl text-primary text-balance">
          A protocol for every concern
        </h2>
        <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground text-pretty">
          Four guided sequences — each blending botanical actives with measured restraint
          — to address the skin's most asked questions.
        </p>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
        {PROTOCOLS.map((p) => {
          const Icon = ICONS[p.id as keyof typeof ICONS] ?? Leaf
          return (
            <div
              key={p.id}
              className="group flex flex-col gap-4 bg-background p-8 transition-colors hover:bg-muted/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-info-soft text-primary transition-colors group-hover:bg-accent-soft">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-primary">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
