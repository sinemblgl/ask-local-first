import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Star,
  MapPin,
  BadgeCheck,
  Heart,
  UtensilsCrossed,
  Scissors,
  Dumbbell,
  Coffee,
  Stethoscope,
  Sparkles,
  Wrench,
} from "lucide-react";
import { businessesIn, type Business } from "@/lib/mock-data";
import type { CityId } from "@/lib/cities";

type CatKey = "all" | "Restaurant" | "Hair Salon" | "Gym" | "Café" | "Dentist" | "General";
type SortKey = "overall" | "value" | "quality" | "satisfaction" | "kindness" | "cleanliness" | "reliability";

const CATS: { key: CatKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "all", label: "All", icon: Sparkles },
  { key: "Restaurant", label: "Restaurants", icon: UtensilsCrossed },
  { key: "Hair Salon", label: "Hair salons", icon: Scissors },
  { key: "Gym", label: "Gyms", icon: Dumbbell },
  { key: "Café", label: "Cafés", icon: Coffee },
  { key: "Dentist", label: "Dentists", icon: Stethoscope },
  { key: "General", label: "General services", icon: Wrench },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: "overall", label: "Locals' overall" },
  { key: "value", label: "Price/performance" },
  { key: "quality", label: "Quality" },
  { key: "satisfaction", label: "Customer satisfaction" },
  { key: "kindness", label: "Staff kindness" },
  { key: "cleanliness", label: "Cleanliness" },
  { key: "reliability", label: "Reliability" },
];

const KNOWN_CATS = new Set(["Restaurant", "Hair Salon", "Gym", "Café", "Dentist"]);

// deterministic 0..1 hash from a string + salt
function h(id: string, salt: string) {
  let x = 2166136261;
  const s = id + "|" + salt;
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  return ((x >>> 0) % 1000) / 1000;
}

type Scores = Record<Exclude<SortKey, "overall">, number> & { localBias: number; overall: number };

function computeScores(b: Business): Scores {
  const base = b.rating; // 0..5
  const j = (salt: string) => (h(b.id, salt) - 0.5) * 0.6; // ±0.3
  const quality = Math.min(5, Math.max(0, base + j("q")));
  const satisfaction = Math.min(5, Math.max(0, base + j("s")));
  const kindness = Math.min(5, Math.max(0, base + j("k")));
  const cleanliness = Math.min(5, Math.max(0, base + j("c")));
  const reliability = Math.min(5, Math.max(0, base + j("r")));
  // value: better when cheaper & well-rated
  const priceN = b.priceRange.length; // 1..4
  const value = Math.min(5, Math.max(0, base + (3 - priceN) * 0.25 + j("v")));

  // local bias: penalize "touristy" tags, reward "family-run", "since", "locals"
  const tagText = (b.tags.join(" ") + " " + (b.realExperience ?? "")).toLowerCase();
  let bias = 0;
  if (/locals?'?s? pick|locals|family-run|since 19|since 20|neighbourhood|neighborhood/.test(tagText)) bias += 0.35;
  if (/tourist|touristy|tourist trap/.test(tagText)) bias -= 0.5;
  if (b.reviewCount < 5000) bias += 0.1; // smaller, local spots
  if (b.priceRange === "€" || b.priceRange === "€€") bias += 0.1;

  const overall =
    quality * 0.25 +
    satisfaction * 0.25 +
    value * 0.15 +
    kindness * 0.1 +
    cleanliness * 0.1 +
    reliability * 0.15 +
    bias;

  return { value, quality, satisfaction, kindness, cleanliness, reliability, localBias: bias, overall };
}

export function LocalsPick({ cityId, cityName }: { cityId: CityId; cityName: string }) {
  const [cat, setCat] = useState<CatKey>("all");
  const [sort, setSort] = useState<SortKey>("overall");

  const items = useMemo(() => {
    const all = businessesIn(cityId);
    const filtered = all.filter((b) => {
      if (cat === "all") return true;
      if (cat === "General") return !KNOWN_CATS.has(b.category);
      return b.category === cat;
    });
    const scored = filtered.map((b) => ({ b, s: computeScores(b) }));
    scored.sort((a, z) => (z.s[sort] as number) - (a.s[sort] as number));
    return scored.slice(0, 6);
  }, [cityId, cat, sort]);

  return (
    <section className="border-t border-border bg-gradient-to-b from-background to-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 text-rose-500 px-3 py-1 text-xs font-medium">
              <Heart className="h-3 w-3 fill-current" /> Locals' Pick
            </div>
            <h2 className="font-display text-3xl sm:text-4xl mt-3">
              What people who actually live in {cityName} love
            </h2>
            <p className="text-muted-foreground mt-1 max-w-xl">
              Ranked by lived-experience signals from residents — not tourist hype or marketing.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {CATS.map((c) => {
            const Icon = c.icon;
            const active = cat === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setCat(c.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs text-muted-foreground mr-1">Sort by:</span>
          {SORTS.map((s) => {
            const active = sort === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setSort(s.key)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No {cat === "all" ? "" : cat.toLowerCase() + " "}picks yet for {cityName}.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map(({ b, s }, i) => {
              const shown = sort === "overall" ? s.overall : (s[sort] as number);
              return (
                <Link
                  key={b.id}
                  to="/business/$id"
                  params={{ id: b.id }}
                  className="group relative block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-elegant"
                >
                  <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-background/90 backdrop-blur px-2 py-0.5 text-[11px] font-bold">
                    #{i + 1} <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={b.image}
                      alt={b.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-semibold truncate">{b.name}</h3>
                          {b.verified && <BadgeCheck className="h-4 w-4 text-primary shrink-0" />}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {b.category} · {b.priceRange}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-3.5 w-3.5 fill-warm text-warm" />
                        <span className="font-medium">{b.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">
                        {b.neighborhood}, {b.city}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-muted-foreground">
                        {SORTS.find((x) => x.key === sort)?.label}
                      </span>
                      <span className="text-xs font-semibold text-primary">
                        {shown.toFixed(2)} / 5
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
