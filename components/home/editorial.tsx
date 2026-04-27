import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Editorial() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-24 md:grid-cols-2 md:items-center md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/cat-rituals.jpg"
            alt="Ritual ingredients"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-[11px] tracking-[0.24em] uppercase text-primary-foreground/70">
            The Maison
          </p>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl text-balance">
            Twelve years of <span className="italic font-light">slow</span> formulation
          </h2>
          <p className="mt-6 max-w-md text-sm md:text-base leading-relaxed text-primary-foreground/85">
            Each formulation begins in our atelier in Provence — a quiet study of plants,
            ferments, and time. Nothing rushed, nothing superfluous. Only what the skin asks for.
          </p>
          <Button
            asChild
            variant="outline"
            className="mt-10 h-12 rounded-none border-primary-foreground/40 bg-transparent px-8 tracking-[0.14em] uppercase text-xs text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            <Link href="#">Read our story</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
