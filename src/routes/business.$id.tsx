import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { findBusiness } from "@/lib/mock-data";
import {
  Star, MapPin, Phone, Globe, Clock, BadgeCheck, Sparkles, Send,
  ChevronRight, MessageCircle, Check, X as XIcon, Users,
} from "lucide-react";
import { useState } from "react";
import { useResolvedPersona, useCity } from "@/lib/city-context";
import { askBusiness, personaInsight } from "@/lib/ai.functions";
import { useServerFn } from "@tanstack/react-start";
import { getPersona, personas, type PersonaId } from "@/lib/cities";
import { useQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/business/$id")({
  loader: ({ params }) => {
    const b = findBusiness(params.id);
    if (!b) throw notFound();
    return { business: b };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.business.name} — AskLocal` },
      { name: "description", content: loaderData?.business.description ?? "" },
      { property: "og:title", content: loaderData?.business.name ?? "" },
      { property: "og:description", content: loaderData?.business.description ?? "" },
      { property: "og:image", content: loaderData?.business.image ?? "" },
    ],
  }),
  component: BusinessPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl">Business not found</h1>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">Back home</Link>
      </div>
    </SiteLayout>
  ),
});

function BusinessPage() {
  const { business: b } = Route.useLoaderData();
  const persona = useResolvedPersona();

  return (
    <SiteLayout>
      <div className="relative h-[260px] sm:h-[360px] bg-muted overflow-hidden">
        <img src={b.image} alt={b.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-20 relative">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-elegant">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">{b.category}</span>
                {b.verified && (
                  <span className="inline-flex items-center gap-1 text-xs text-primary">
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified
                  </span>
                )}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl mt-2">{b.name}</h1>
              <p className="text-muted-foreground mt-2 max-w-xl">{b.description}</p>
              <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warm text-warm" />
                  <span className="font-semibold">{b.rating}</span>
                  <span className="text-muted-foreground">({b.reviewCount} reviews)</span>
                </div>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {b.neighborhood}, {b.city}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-success font-medium flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {b.hours}
                </span>
                <span className="text-muted-foreground">· {b.priceRange}</span>
              </div>
            </div>
            <div className="flex gap-2">
              {b.phone !== "—" && (
                <a href={`tel:${b.phone}`} className="inline-flex items-center gap-1.5 rounded-xl border border-border h-10 px-4 text-sm font-medium hover:bg-muted">
                  <Phone className="h-4 w-4" /> Call
                </a>
              )}
              {b.website !== "—" && (
                <a href={`https://${b.website}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-primary-foreground h-10 px-4 text-sm font-medium hover:opacity-90">
                  <Globe className="h-4 w-4" /> Website
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-6 pb-16">
          <div className="lg:col-span-2 space-y-6">
            <Section icon={<Sparkles className="h-4 w-4" />} title="AskLocal honest take">
              <p className="text-foreground/90 leading-relaxed">
                {b.realExperience ?? b.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success px-2 py-0.5">
                  Grounded in real local knowledge
                </span>
              </div>
            </Section>

            <PeopleLikeMe businessId={b.id} personaId={persona.id} />

            <BusinessChat businessId={b.id} name={b.name} personaId={persona.id} />

            <Section icon={<MessageCircle className="h-4 w-4" />} title="Recent reviews">
              <div className="space-y-4">
                {sampleReviews.map((r, i) => (
                  <div key={i} className="rounded-xl bg-muted/40 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/15 text-primary text-xs font-semibold flex items-center justify-center">
                          {r.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{r.name}</p>
                          <p className="text-xs text-muted-foreground">{r.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className={`h-3.5 w-3.5 ${k < r.stars ? "fill-warm text-warm" : "text-muted-foreground/30"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm mt-3 text-foreground/90">{r.body}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="space-y-6">
            <BestForCard
              bestFor={b.bestFor}
              notIdealFor={b.notIdealFor}
            />

            {b.signatureDishes && b.signatureDishes.length > 0 && (
              <Section title="Signature">
                <ul className="text-sm space-y-1.5">
                  {b.signatureDishes.map((s: string) => (
                    <li key={s} className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-primary" /> {s}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title="Ask about this place">
              <ul className="space-y-2">
                {[
                  `Is ${b.name} a tourist trap?`,
                  `Is ${b.name} overpriced?`,
                  `Do ${persona.label.toLowerCase()}s like ${b.name}?`,
                  `What should I order at ${b.name}?`,
                ].map((q) => (
                  <li key={q}>
                    <Link to="/search" search={{ q }} className="group flex items-center justify-between rounded-lg px-3 py-2 hover:bg-muted text-sm">
                      <span>{q}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Compare nearby">
              <Link
                to="/compare"
                search={{ ids: b.id }}
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                Compare {b.name} with another <ChevronRight className="h-4 w-4" />
              </Link>
            </Section>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function Section({ icon, title, children }: { icon?: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="font-semibold flex items-center gap-2 mb-4">
        {icon && <span className="text-primary">{icon}</span>}
        {title}
      </h2>
      {children}
    </section>
  );
}

function BestForCard({ bestFor, notIdealFor }: { bestFor: PersonaId[]; notIdealFor: PersonaId[] }) {
  return (
    <Section icon={<Users className="h-4 w-4" />} title="Who is this place for?">
      <div className="space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-success mb-2">Best for</p>
          <div className="flex flex-wrap gap-1.5">
            {bestFor.length === 0 ? (
              <span className="text-xs text-muted-foreground">—</span>
            ) : (
              bestFor.map((id) => {
                const p = getPersona(id);
                return (
                  <span key={id} className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success text-xs px-2 py-1">
                    <Check className="h-3 w-3" /> {p.emoji} {p.label}
                  </span>
                );
              })
            )}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-destructive mb-2">Not ideal for</p>
          <div className="flex flex-wrap gap-1.5">
            {notIdealFor.length === 0 ? (
              <span className="text-xs text-muted-foreground">No common complaints</span>
            ) : (
              notIdealFor.map((id) => {
                const p = getPersona(id);
                return (
                  <span key={id} className="inline-flex items-center gap-1 rounded-full bg-destructive/10 text-destructive text-xs px-2 py-1">
                    <XIcon className="h-3 w-3" /> {p.emoji} {p.label}
                  </span>
                );
              })
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

function PeopleLikeMe({ businessId, personaId }: { businessId: string; personaId: PersonaId }) {
  const { setPersona } = useCity();
  const fn = useServerFn(personaInsight);
  const { data, isLoading } = useQuery({
    queryKey: ["personaInsight", businessId, personaId],
    queryFn: () => fn({ data: { businessId, personaId } }),
    staleTime: 1000 * 60 * 10,
  });

  return (
    <Section icon={<Users className="h-4 w-4" />} title="People like me">
      <p className="text-xs text-muted-foreground mb-3">
        Switch personas — the answer changes for who you are.
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {personas.map((p) => (
          <button
            key={p.id}
            onClick={() => setPersona(p.id)}
            className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
              personaId === p.id ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/40"
            }`}
          >
            {p.emoji} {p.label}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-muted/40 p-4 text-sm leading-relaxed min-h-[80px]">
        {isLoading ? (
          <span className="text-muted-foreground">Thinking for {getPersona(personaId).label.toLowerCase()}s…</span>
        ) : data?.error ? (
          <span className="text-destructive">Couldn't generate insight: {data.error}</span>
        ) : (
          data?.answer || <span className="text-muted-foreground">No insight yet.</span>
        )}
      </div>
    </Section>
  );
}

function BusinessChat({ businessId, name, personaId }: { businessId: string; name: string; personaId: PersonaId }) {
  const fn = useServerFn(askBusiness);
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([
    { role: "ai", text: `Hi! Ask me anything specifically about ${name}. I won't give generic answers.` },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (!input.trim() || busy) return;
    const question = input;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: question }]);
    setBusy(true);
    try {
      const res = await fn({ data: { businessId, personaId, question } });
      setMessages((m) => [
        ...m,
        { role: "ai", text: res.error ? `Sorry — ${res.error}` : res.answer },
      ]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        { role: "ai", text: `Sorry — ${e instanceof Error ? e.message : "request failed"}` },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Section icon={<Sparkles className="h-4 w-4" />} title={`Ask ${name}`}>
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : ""}`}>
            <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {busy && (
          <div className="text-xs text-muted-foreground animate-pulse">Thinking…</div>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
        className="mt-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask anything about ${name}…`}
          className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary/40"
          disabled={busy}
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-primary text-primary-foreground h-10 w-10 flex items-center justify-center hover:opacity-90 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </Section>
  );
}

const sampleReviews = [
  { name: "Maya R.", date: "2 days ago", stars: 5, body: "Excellent. The team was attentive and the experience matched what I'd read online." },
  { name: "Jordan T.", date: "1 week ago", stars: 5, body: "Pricing matched what they quoted online. Highly recommend." },
  { name: "Priya K.", date: "3 weeks ago", stars: 4, body: "Great overall, just a small wait past my appointment time." },
];
