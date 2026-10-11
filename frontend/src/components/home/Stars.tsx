import { Star } from "lucide-react";

// Five-star row for a numeric rating (only used with genuine Google review data).
export function Stars({ rating, className = "h-3.5 w-3.5" }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`} dir="ltr">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${className} ${i <= rating ? "fill-gold text-gold" : "fill-black/12 text-black/12"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}
