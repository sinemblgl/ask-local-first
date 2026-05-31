import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SearchBar } from "@/components/site/SearchBar";
import { BusinessCard } from "@/components/site/BusinessCard";
import { businesses } from "@/lib/mock-data";
import { Sparkles, Globe, Star, Instagram, FileText, ShieldCheck, ChevronRight, Clock } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({ q: z.string().optional().default("") });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: ({ match }) => ({
    meta: [
      { title: `${(match.search as { q?: string }).q || "Ask"} — AskLocal` },
      { name: "description", content: "AI-powered answers about local businesses with cited sources." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const query = q || "Best women's haircut in the Mission under $80";
  const matched = businesses.slice(0, 3);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <SearchBar initial={query} size="md" />

        {/* AI answer */}
        <article className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            AskLocal Answer
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-success/10 text-success px-2 py-0.5">
              <ShieldCheck className="h-3 w-3" /> 94% confidence
            </span>
            <span className="ml-auto text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> Updated 2h ago
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl mt-3 leading-tight">{query}</h1>

          <div className="prose prose-sm dark:prose-invert mt-5 text-foreground/90 leading-relaxed space-y-3 max-w-none">
            <p>
              In the Mission District, a women's haircut typically runs <strong>$65–$95</strong>, with most stylists charging around <strong>$75</strong> for a wash-cut-style. <Cite n={1} /> Three salons consistently rated above 4.8 stars fit your budget:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Luna Hair Studio</strong> — $75 standard cut, walk-ins welcome, color specialists. <Cite n={2} /></li>
              <li><strong>Hayes Barbier</strong> — $80 stylist cut, online booking, open until 8pm.</li>
              <li><strong>Folsom Hair Co.</strong> — $68 mid-week special, vegan products.</li>
            </ul>
            <p>
              Most appointments book 3–5 days out. Walk-ins are easiest on Tuesday and Wednesday afternoons. <Cite n={3} />
            </p>
          </div>

          {/* Sources */}
          <div className="mt-6 pt-5 border-t border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Sources</p>
            <div className="grid sm:grid-cols-3 gap-2">
              <Source n={1} icon={<Star className="h-3.5 w-3.5" />} label="Google Reviews" host="2,140 reviews aggregated" />
              <Source n={2} icon={<Globe className="h-3.5 w-3.5" />} label="lunahair.co" host="Official price list" />
              <Source n={3} icon={<Instagram className="h-3.5 w-3.5" />} label="@lunastudio" host="Stories & posts" />
            </div>
          </div>

          {/* Follow up */}
          <div className="mt-6 pt-5 border-t border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Ask follow-up</p>
            <div className="flex flex-wrap gap-2">
              {["Which one books online?", "Cheapest option this weekend?", "Does Luna do balayage?"].map((s) => (
                <Link key={s} to="/search" search={{ q: s }} className="text-sm rounded-full border border-border bg-background px-3 py-1.5 hover:border-primary/40 hover:text-foreground">{s}</Link>
              ))}
            </div>
          </div>
        </article>

        {/* Related businesses */}
        <section className="mt-10">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" /> Matching businesses
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matched.map((b) => <BusinessCard key={b.id} b={b} />)}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-semibold mb-4">Related questions</h2>
          <div className="rounded-2xl border border-border bg-card divide-y divide-border">
            {[
              "What's the tipping standard at SF salons?",
              "Best stylist for curly hair in the Mission?",
              "Do any salons in the Mission do same-day color?",
            ].map((r) => (
              <Link key={r} to="/search" search={{ q: r }} className="flex items-center justify-between px-5 py-3.5 hover:bg-muted/50">
                <span className="text-sm">{r}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}

function Cite({ n }: { n: number }) {
  return <sup className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-primary/10 px-1 text-[10px] font-medium text-primary no-underline">{n}</sup>;
}

function Source({ n, icon, label, host }: { n: number; icon: React.ReactNode; label: string; host: string }) {
  return (
    <div className="rounded-xl border border-border bg-background p-3 flex items-start gap-3">
      <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary text-[10px] font-medium shrink-0">{n}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-xs font-medium truncate">{icon}{label}</div>
        <p className="text-[11px] text-muted-foreground truncate">{host}</p>
      </div>
    </div>
  );
}
