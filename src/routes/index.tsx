import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SearchBar } from "@/components/site/SearchBar";
import { BusinessCard } from "@/components/site/BusinessCard";
import { businesses, categories, trendingQuestions, exampleQuestions } from "@/lib/mock-data";
import { ArrowUpRight, Sparkles, Scissors, UtensilsCrossed, Smile, Dumbbell, Wrench, Coffee, Stethoscope, ShieldCheck, MessageCircleQuestion, TrendingUp } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AskLocal — Ask anything about local businesses" },
      { name: "description", content: "AI-powered local discovery. Ask one question, get everything you need to know about hair salons, dentists, restaurants, gyms and more — backed by community knowledge." },
      { property: "og:title", content: "AskLocal — Ask anything about local businesses" },
      { property: "og:description", content: "AI-powered local discovery. Ask one question, get everything you need to know." },
    ],
  }),
  component: Index,
});

const iconMap = { Scissors, UtensilsCrossed, Smile, Dumbbell, Wrench, Coffee, Stethoscope, Sparkles } as const;

function Index() {
  const navigate = useNavigate();

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur px-3 py-1 text-xs font-medium text-muted-foreground mb-8">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative rounded-full bg-primary h-1.5 w-1.5" />
            </span>
            Now answering 2.4M questions a month
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05]">
            Ask anything about a <span className="gradient-text italic">local business.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            One question. Real answers. AskLocal combines AI with community knowledge to tell you what hours, prices, reviews and websites can't.
          </p>

          <div className="mt-10 max-w-2xl mx-auto">
            <SearchBar />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-muted-foreground">Try:</span>
              {exampleQuestions.map((q) => (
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

      {/* Categories */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">Browse by category</h2>
              <p className="text-muted-foreground mt-1">Local businesses, organized by what people search.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((c) => {
              const Icon = iconMap[c.icon as keyof typeof iconMap] ?? Sparkles;
              return (
                <Link
                  key={c.name}
                  to="/search"
                  search={{ q: c.name }}
                  className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-elegant"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <p className="mt-4 font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.count.toLocaleString()} places</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top businesses */}
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">Loved by locals</h2>
              <p className="text-muted-foreground mt-1">Top-rated businesses in your area this week.</p>
            </div>
            <Link to="/search" search={{ q: "top rated" }} className="hidden sm:inline-flex text-sm font-medium text-primary hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {businesses.map((b) => <BusinessCard key={b.id} b={b} />)}
          </div>
        </div>
      </section>

      {/* Trending Q&A */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-warm/15 text-warm px-3 py-1 text-xs font-medium">
                <TrendingUp className="h-3.5 w-3.5" /> Trending now
              </div>
              <h2 className="font-display text-3xl sm:text-4xl mt-3">What your neighbors are asking</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                Real questions, real answers. Browse the community Q&A or ask your own — and earn reputation when you help out.
              </p>
              <Link to="/qa" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                Open community hub <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-2">
              {trendingQuestions.map((q, i) => (
                <button
                  key={q}
                  onClick={() => navigate({ to: "/search", search: { q } })}
                  className="group w-full text-left rounded-xl border border-border bg-card px-4 py-3 transition-all hover:border-primary/30 hover:shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted-foreground w-5">{String(i + 1).padStart(2, "0")}</span>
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

      {/* Trust strip */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-3 gap-8">
            <Pillar icon={<Sparkles className="h-5 w-5" />} title="Conversational AI" body="Ask a real question, get a real answer — pulled from official sources, reviews, and your community." />
            <Pillar icon={<ShieldCheck className="h-5 w-5" />} title="Sources & confidence" body="Every answer shows where it came from and how confident we are. Verified info is badged." />
            <Pillar icon={<MessageCircleQuestion className="h-5 w-5" />} title="Owned by the community" body="Locals contribute corrections and updates. Business owners verify their own info." />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-10 sm:p-14 shadow-elegant">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl leading-tight">Own a business? Claim it free.</h2>
              <p className="mt-3 text-primary-foreground/80 text-lg">Update hours and prices, answer questions, and reach customers actively searching for what you offer.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/dashboard" className="inline-flex items-center gap-1.5 rounded-xl bg-background text-foreground px-5 h-11 font-medium hover:opacity-90">
                  Open dashboard <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to="/pricing" className="inline-flex items-center rounded-xl border border-primary-foreground/30 px-5 h-11 font-medium hover:bg-primary-foreground/10">
                  See pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Pillar({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{body}</p>
    </div>
  );
}
