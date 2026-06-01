import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { businessesIn, findBusiness } from "@/lib/mock-data";
import { useResolvedCity, useResolvedPersona } from "@/lib/city-context";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { compareBusinesses } from "@/lib/ai.functions";
import { Sparkles, GitCompare, Star, UtensilsCrossed, Scissors, Coffee, Dumbbell, Stethoscope, Wrench } from "lucide-react";
import { z } from "zod";
import ReactMarkdown from "react-markdown";

type CatKey = "all" | "Restaurant" | "Café" | "Hair Salon" | "Gym" | "Dentist" | "Other";
const CATEGORIES: { key: CatKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "all", label: "All", icon: Sparkles },
  { key: "Restaurant", label: "Restaurants", icon: UtensilsCrossed },
  { key: "Café", label: "Cafés", icon: Coffee },
  { key: "Hair Salon", label: "Beauty & hair", icon: Scissors },
  { key: "Gym", label: "Gyms", icon: Dumbbell },
  { key: "Dentist", label: "Dentists", icon: Stethoscope },
  { key: "Other", label: "Other", icon: Wrench },
];
const KNOWN_CATS = new Set(["Restaurant", "Café", "Hair Salon", "Gym", "Dentist"]);


const schema = z.object({ ids: z.string().optional().default("") });

export const Route = createFileRoute("/compare")({
  validateSearch: schema,
  head: () => ({
    meta: [
      { title: "Compare businesses — AskLocal" },
      { name: "description", content: "AI side-by-side comparison of local businesses for your persona." },
    ],
  }),
  component: ComparePage,
});

function ComparePage() {
  const { ids } = Route.useSearch();
  const city = useResolvedCity();
  const persona = useResolvedPersona();
  const initial = ids ? ids.split(",").filter(Boolean) : [];
  const [selected, setSelected] = useState<string[]>(initial);
  const [verdict, setVerdict] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [cat, setCat] = useState<CatKey>("all");
  const fn = useServerFn(compareBusinesses);

  const all = businessesIn(city.id).filter((b) => {
    if (cat === "all") return true;
    if (cat === "Other") return !KNOWN_CATS.has(b.category);
    return b.category === cat;
  });

  // group filtered list by category for clarity
  const grouped = all.reduce<Record<string, typeof all>>((acc, b) => {
    const key = KNOWN_CATS.has(b.category) ? b.category : "Other";
    (acc[key] ||= []).push(b);
    return acc;
  }, {});


  const toggle = (id: string) => {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : s.length >= 4 ? s : [...s, id]
    );
  };

  const run = async () => {
    if (selected.length < 2) return;
    setBusy(true);
    setErr(null);
    setVerdict(null);
    try {
      const res = await fn({ data: { businessIds: selected, personaId: persona.id } });
      if (res.error) setErr(res.error);
      else setVerdict(res.answer);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Request failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-2 text-xs font-medium text-primary">
          <GitCompare className="h-4 w-4" /> Compare in {city.flag} {city.name}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl mt-2">
          Stop agonising. Pick 2–4 and we'll decide.
        </h1>
        <p className="text-muted-foreground mt-2">
          AI compares price, wait times, satisfaction, value and fit for{" "}
          <span className="text-foreground font-medium">{persona.emoji} {persona.label.toLowerCase()}s</span>.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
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

        {all.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">
            No businesses in this category for {city.name} yet.
          </p>
        ) : (
          <div className="mt-6 space-y-8">
            {Object.entries(grouped).map(([groupKey, list]) => (
              <div key={groupKey}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {CATEGORIES.find((c) => c.key === groupKey)?.label ?? groupKey}{" "}
                  <span className="text-muted-foreground/60">· {list.length}</span>
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {list.map((b) => {
                    const checked = selected.includes(b.id);
                    return (
                      <button
                        key={b.id}
                        onClick={() => toggle(b.id)}
                        className={`text-left rounded-2xl border p-4 transition-all ${
                          checked ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-sm">{b.name}</p>
                            <p className="text-xs text-muted-foreground">{b.category} · {b.priceRange}</p>
                          </div>
                          <div className="flex items-center gap-0.5 text-xs">
                            <Star className="h-3 w-3 fill-warm text-warm" />
                            <span className="font-medium">{b.rating}</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2">
                          {b.realExperience ?? b.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}


        <div className="mt-6 sticky bottom-4 z-10 flex items-center justify-between rounded-2xl border border-border bg-card/95 backdrop-blur p-4 shadow-elegant">
          <p className="text-sm">
            <span className="font-semibold">{selected.length}</span> selected
            <span className="text-muted-foreground"> (min 2, max 4)</span>
          </p>
          <button
            onClick={() => void run()}
            disabled={selected.length < 2 || busy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-primary-foreground px-4 h-10 text-sm font-medium hover:opacity-90 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {busy ? "Comparing…" : "Compare with AI"}
          </button>
        </div>

        {err && (
          <p className="mt-6 text-destructive text-sm">Error: {err}</p>
        )}

        {verdict && (
          <article className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-medium text-primary mb-3">
              <Sparkles className="h-4 w-4" /> Verdict for {persona.emoji} {persona.label}
            </div>
            <h2 className="font-display text-2xl mb-4">
              {selected.map((id) => findBusiness(id)?.name).filter(Boolean).join(" vs ")}
            </h2>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{verdict}</ReactMarkdown>
            </div>
          </article>
        )}
      </div>
    </SiteLayout>
  );
}
