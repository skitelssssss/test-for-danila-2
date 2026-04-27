import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-12 md:gap-12 md:py-24 lg:py-32">
        <div className="md:col-span-5 lg:col-span-5 flex flex-col justify-center">
          <p className="font-sans text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
            Spring Edition — 2026
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight text-primary text-balance md:text-6xl lg:text-7xl">
            The art of<br />
            <span className="italic font-light">considered</span><br />
            beauty.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80">
            Botanical formulations crafted in small batches from rare ingredients —
            for a daily ritual that returns the skin to its quiet equilibrium.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild className="h-12 rounded-none px-8 tracking-[0.14em] uppercase text-xs">
              <Link href="/catalog">Explore the collection</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-12 rounded-none px-2 tracking-[0.14em] uppercase text-xs underline-offset-8 hover:bg-transparent hover:underline"
            >
              <Link href="#protocols">Discover protocols</Link>
            </Button>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-8">
            <Stat label="Botanical actives" value="98%" />
            <Stat label="Crafted in" value="Provence" />
            <Stat label="Cruelty-free" value="Always" />
          </dl>
        </div>

        <div className="md:col-span-7 lg:col-span-7 relative">
          <div className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden">
            <Image
              src="/images/hero-luxury.jpg"
              alt="Botanical skincare arrangement"
              fill
              priority
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden md:block bg-background border border-border p-6 max-w-[260px]">
            <p className="font-serif text-base text-primary">No.07</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Élixir Botanique — a concentrated radiance serum, 12 years in the making.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground">{label}</dt>
      <dd className="mt-2 font-serif text-2xl text-primary">{value}</dd>
    </div>
  )
}
