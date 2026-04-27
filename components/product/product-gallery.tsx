"use client"

import Image from "next/image"
import { useState } from "react"

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setZoom({
      active: true,
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div className="grid gap-4 md:grid-cols-[80px_1fr] md:gap-6">
      {/* Thumbnails */}
      <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:flex-col md:gap-3 md:overflow-visible">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={`relative aspect-square shrink-0 w-20 overflow-hidden border transition-colors ${
              active === i ? "border-primary" : "border-border hover:border-foreground/50"
            }`}
          >
            <Image
              src={src || "/placeholder.svg"}
              alt={`${name} thumbnail ${i + 1}`}
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main */}
      <div
        className="order-1 relative aspect-[4/5] overflow-hidden bg-muted md:order-2"
        onMouseMove={handleMove}
        onMouseLeave={() => setZoom({ active: false, x: 50, y: 50 })}
      >
        <Image
          src={images[active] || "/placeholder.svg"}
          alt={name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-300"
          style={{
            transform: zoom.active ? "scale(1.6)" : "scale(1)",
            transformOrigin: `${zoom.x}% ${zoom.y}%`,
          }}
        />
      </div>
    </div>
  )
}
