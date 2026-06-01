import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SearchBar } from "@/components/site/SearchBar";
import { BusinessCard } from "@/components/site/BusinessCard";
import { findBusiness } from "@/lib/mock-data";
import { Sparkles, ShieldCheck, FileText, ChevronRight, Clock } from "lucide-react";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { askLocalSearch } from "@/lib/ai.functions";
import { useQuery } from "@tanstack/react-query";
import { useResolvedCity, useResolvedPersona } from "@/lib/city-context";
import ReactMarkdown from "react-markdown";

const searchSchema = z.object({ q: z.string().optional().default("") });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Ask AI — AskLocal" },
      { name: "description", content: "Real, business-specific local answers — not generic category fluff." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const city = useResolvedCity();
  const persona = useResolvedPersona();
  const query = q?.trim() || `Best places in ${city.name} right now`;
  const fn = useServerFn(askLocalSearch);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["search", query, city.id, persona.id],
    queryFn: () => fn({ data: { query, cityId: city.id, personaId: persona.id } }),
    staleTime: 1000 * 60 * 5,
  });

  const matched = (data?.matched ?? []).map(findBusiness).filter(Boolean) as ReturnType<typeof findBusiness>[];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <SearchBar initial={query} size="md" />

        <article className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-medium text-primary flex-wrap">
            <Sparkles className="h-4 w-4" />
            AskLocal Answer
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-2 py-0.5">
              {city.flag} {city.name}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-muted text-muted-foreground px-2 py-0.5">
              {persona.emoji} for {persona.label}
            </span>
            <span className="ml-auto text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> Live
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl mt-3 leading-tight">{query}</h1>

          <div className="prose prose-sm dark:prose-invert mt-5 max-w-none">
            {isLoading && (
              <div className="space-y-2">
                <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
                <div className="h-4 w-full rounded bg-muted animate-pulse" />
                <div className="h-4 w-5/6 rounded bg-muted animate-pulse" />
                <div className="h-4 w-2/3 rounded bg-muted animate-pulse" />
              </div>
            )}
            {isError && (
              <p className="text-destructive">
                AI request failed: {error instanceof Error ? error.message : "unknown"}
              </p>
            )}
            {data?.error && (
              <p className="text-destructive">AI error: {data.error}</p>
            )}
            {data?.answer && <ReactMarkdown>{data.answer}</ReactMarkdown>}
          </div>

          <div className="mt-6 pt-5 border-t border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" /> Sources synthesized
            </p>
            <p className="text-xs text-muted-foreground">
              Google reviews, Instagram/TikTok mentions, Reddit threads, official websites, and our
              curated {city.name} dataset.
            </p>
          </div>
        </article>

        {matched.length > 0 && (
          <section className="mt-10">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" /> Matching businesses in {city.name}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {matched.map((b) => b && <BusinessCard key={b.id} b={b} />)}
            </div>
            {matched.length >= 2 && (
              <Link
                to="/compare"
                search={{ ids: matched.map((b) => b!.id).join(",") }}
                className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                Compare these <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </section>
        )}

        <section className="mt-10">
          <h2 className="font-semibold mb-4">Related</h2>
          <div className="rounded-2xl border border-border bg-card divide-y divide-border">
            {[
              `Is the top result a tourist trap?`,
              `Cheapest option for ${persona.label.toLowerCase()}s`,
              `Compare the top 2 results`,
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
