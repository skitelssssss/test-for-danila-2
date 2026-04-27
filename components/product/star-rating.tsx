import { Star } from "lucide-react"

export function StarRating({
  rating,
  size = "sm",
  showNumber = false,
}: {
  rating: number
  size?: "sm" | "md"
  showNumber?: boolean
}) {
  const dim = size === "sm" ? "h-3 w-3" : "h-4 w-4"
  return (
    <div className="flex items-center gap-1.5" aria-label={`Rating: ${rating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < Math.round(rating)
          return (
            <Star
              key={i}
              className={`${dim} ${
                filled ? "fill-primary text-primary" : "fill-transparent text-border"
              }`}
              strokeWidth={1.5}
            />
          )
        })}
      </div>
      {showNumber && (
        <span className="text-xs text-muted-foreground">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}
