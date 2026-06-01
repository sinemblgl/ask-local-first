import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { LocalsPick } from "@/components/site/LocalsPick";
import { SearchBar } from "@/components/site/SearchBar";
import { BusinessCard } from "@/components/site/BusinessCard";
import {
  businessesIn,
  categories,
  trendingQuestionsByCity,
  exampleQuestionsByCity,
} from "@/lib/mock-data";
import { useResolvedCity } from "@/lib/city-context";
import {
  ArrowUpRight,
  Sparkles,
  Scissors,
  UtensilsCrossed,
  Smile,
  Dumbbell,
  Wrench,
  Coffee,
  Stethoscope,
  ShieldCheck,
  MessageCircleQuestion,
  TrendingUp,
  MapPin,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AskLocal — Real answers about real local businesses" },
      {
        name: "description",
        content:
          "Hyperlocal AI for Évora, Lisbon, Porto, Rome, Milan, Madrid and Barcelona. Honest, business-specific answers — not generic category info.",
      },
      { property: "og:title", content: "AskLocal — Hyperlocal AI" },
      {
        property: "og:description",
        content: "Real answers about real local businesses.",
      },
    ],
  }),
  component: Index,
});

const iconMap = {
  Scissors,
  UtensilsCrossed,
  Smile,
  Dumbbell,
  Wrench,
  Coffee,
  Stethoscope,
  Sparkles,
} as const;

function Index() {
  const navigate = useNavigate();
  const city = useResolvedCity();
  const local = businessesIn(city.id).slice(0, 6);
  const trending = trendingQuestionsByCity[city.id] ?? [];
  const examples = exampleQuestionsByCity[city.id] ?? [];

  return (
    <SiteLayout>
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-24 sm:pb-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium text-muted-foreground mb-6">
            <MapPin className="h-3 w-3 text-primary" />
            Exploring <span className="text-foreground font-semibold">{city.flag} {city.name}</span>
            <Link to="/" search={{ pickCity: 1 } as never} className="text-primary hover:underline ml-1">
              change
            </Link>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05]">
            Ask anything about a <span className="gradient-text italic">local business.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real, business-specific answers — not generic category info. Powered by AI grounded in
            reviews, Instagram, TikTok, Reddit and lived local experience.
          </p>

          <div className="mt-10 max-w-2xl mx-auto">
            <SearchBar />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-muted-foreground">Try:</span>
              {examples.map((q) => (
                <button
                  key={q}
                  onClick={() => navigate({ to: "/search", search: { q } })}
                  className="rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">Browse {city.name} by category</h2>
              <p className="text-muted-foreground mt-1">
                Local businesses, organized by what people search.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((c) => {
              const Icon = iconMap[c.icon as keyof typeof iconMap] ?? Sparkles;
              return (
                <Link
                  key={c.name}
                  to="/search"
                  search={{ q: `Best ${c.name.toLowerCase()} in ${city.name}` }}
                  className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-elegant"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <p className="mt-4 font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground">in {city.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">Loved by locals in {city.name}</h2>
              <p className="text-muted-foreground mt-1">
                Real businesses with honest, lived-experience summaries.
              </p>
            </div>
          </div>
          {local.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Our {city.name} dataset is still growing. Ask the AI anything — it'll be honest about
              what it knows.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {local.map((b) => (
                <BusinessCard key={b.id} b={b} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-warm/15 text-warm px-3 py-1 text-xs font-medium">
                <TrendingUp className="h-3.5 w-3.5" /> Trending in {city.name}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl mt-3">What locals are asking</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                Real questions, real answers. Tap any to see how AskLocal responds for your persona.
              </p>
            </div>
            <div className="space-y-2">
              {trending.map((q, i) => (
                <button
                  key={q}
                  onClick={() => navigate({ to: "/search", search: { q } })}
                  className="group w-full text-left rounded-xl border border-border bg-card px-4 py-3 transition-all hover:border-primary/30 hover:shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted-foreground w-5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <MessageCircleQuestion className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm flex-1">{q}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-3 gap-8">
            <Pillar
              icon={<Sparkles className="h-5 w-5" />}
              title="Business-specific, never generic"
              body="Ask about a place — get an answer about THAT place, not the category. No more 'hair salons usually charge…' fluff."
            />
            <Pillar
              icon={<ShieldCheck className="h-5 w-5" />}
              title="People Like Me"
              body="Tell us you're a student, tourist, parent or remote worker — we filter and answer for people like you."
            />
            <Pillar
              icon={<MessageCircleQuestion className="h-5 w-5" />}
              title="Honest about trade-offs"
              body="Tourist trap? Overpriced? Too loud for studying? We say it plainly."
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Pillar({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{body}</p>
    </div>
  );
}
