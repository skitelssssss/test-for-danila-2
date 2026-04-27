import { Hero } from "@/components/home/hero"
import { Protocols } from "@/components/home/protocols"
import { Categories } from "@/components/home/categories"
import { Bestsellers } from "@/components/home/bestsellers"
import { Editorial } from "@/components/home/editorial"
import { getBestsellers } from "@/lib/data"

export default function HomePage() {
  const bestsellers = getBestsellers()
  return (
    <>
      <Hero />
      <Protocols />
      <Categories />
      <Bestsellers products={bestsellers} />
      <Editorial />
    </>
  )
}
