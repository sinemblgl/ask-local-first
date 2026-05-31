import { Link } from "@tanstack/react-router";
import { Star, MapPin, BadgeCheck } from "lucide-react";
import type { Business } from "@/lib/mock-data";

export function BusinessCard({ b }: { b: Business }) {
  return (
    <Link
      to="/business/$id"
      params={{ id: b.id }}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-elegant"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img src={b.image} alt={b.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold truncate">{b.name}</h3>
              {b.verified && <BadgeCheck className="h-4 w-4 text-primary shrink-0" />}
            </div>
            <p className="text-xs text-muted-foreground">{b.category} · {b.priceRange}</p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-3.5 w-3.5 fill-warm text-warm" />
            <span className="font-medium">{b.rating}</span>
            <span className="text-muted-foreground text-xs">({b.reviewCount})</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span className="truncate">{b.neighborhood}, {b.city}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {b.tags.slice(0, 2).map((t) => (
            <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
