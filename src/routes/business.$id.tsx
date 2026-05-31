import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { businesses } from "@/lib/mock-data";
import { Star, MapPin, Phone, Globe, Clock, BadgeCheck, Sparkles, Send, TrendingUp, ChevronRight, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/business/$id")({
  loader: ({ params }) => {
    const b = businesses.find((x) => x.id === params.id);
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
  return (
    <SiteLayout>
      {/* Hero image */}
      <div className="relative h-[280px] sm:h-[380px] bg-muted overflow-hidden">
        <img src={b.image} alt={b.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-20 relative">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-elegant">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">{b.category}</span>
                {b.verified && <span className="inline-flex items-center gap-1 text-xs text-primary"><BadgeCheck className="h-3.5 w-3.5" /> Verified</span>}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl mt-2">{b.name}</h1>
              <p className="text-muted-foreground mt-2 max-w-xl">{b.description}</p>
              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warm text-warm" />
                  <span className="font-semibold">{b.rating}</span>
                  <span className="text-muted-foreground">({b.reviewCount} reviews)</span>
                </div>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {b.neighborhood}, {b.city}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-success font-medium flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {b.hours}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <a href={`tel:${b.phone}`} className="inline-flex items-center gap-1.5 rounded-xl border border-border h-10 px-4 text-sm font-medium hover:bg-muted">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a href={`https://${b.website}`} className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-primary-foreground h-10 px-4 text-sm font-medium hover:opacity-90">
                <Globe className="h-4 w-4" /> Website
              </a>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="grid lg:grid-cols-3 gap-6 mt-6 pb-16">
          <div className="lg:col-span-2 space-y-6">
            {/* AI Summary */}
            <Section icon={<Sparkles className="h-4 w-4" />} title="AskLocal summary">
              <p className="text-foreground/90 leading-relaxed">
                {b.name} is a {b.priceRange === "$$" ? "mid-priced" : "premium"} {b.category.toLowerCase()} in {b.neighborhood}, known for {b.tags[0]?.toLowerCase()} and consistently high reviews. Most customers mention friendly service and quick turnaround. Booking 3–4 days ahead is recommended on weekends.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success px-2 py-0.5">94% confidence</span>
                Updated this morning · 8 sources
              </div>
            </Section>

            {/* AI chat */}
            <BusinessChat name={b.name} />

            {/* Reviews */}
            <Section icon={<MessageCircle className="h-4 w-4" />} title="Recent reviews">
              <div className="space-y-4">
                {sampleReviews.map((r, i) => (
                  <div key={i} className="rounded-xl bg-muted/40 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/15 text-primary text-xs font-semibold flex items-center justify-center">{r.name[0]}</div>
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

          {/* Side */}
          <div className="space-y-6">
            <Section title="Popular questions">
              <ul className="space-y-2">
                {[
                  "Do you take walk-ins on weekends?",
                  "How much is a women's cut + color?",
                  "Is there parking nearby?",
                ].map((q) => (
                  <li key={q}>
                    <Link to="/search" search={{ q: `${q} ${b.name}` }} className="group flex items-center justify-between rounded-lg px-3 py-2 hover:bg-muted text-sm">
                      <span>{q}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Busy hours" icon={<TrendingUp className="h-4 w-4" />}>
              <div className="flex items-end gap-1 h-24">
                {[20, 30, 50, 80, 95, 70, 40, 60, 85, 90, 60, 30].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-primary/30 hover:bg-primary transition-colors" style={{ height: `${h}%` }} title={`${9 + i}:00`} />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Busiest at 1pm and 6pm. Today's data based on visits.</p>
            </Section>

            <Section title="Services & pricing">
              <ul className="text-sm divide-y divide-border">
                {[
                  { s: "Women's cut", p: "$75" },
                  { s: "Men's cut", p: "$55" },
                  { s: "Balayage", p: "$180+" },
                  { s: "Color refresh", p: "$120" },
                ].map((row) => (
                  <li key={row.s} className="flex justify-between py-2.5">
                    <span>{row.s}</span>
                    <span className="font-medium">{row.p}</span>
                  </li>
                ))}
              </ul>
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

function BusinessChat({ name }: { name: string }) {
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([
    { role: "ai", text: `Hi! I'm AskLocal's AI for ${name}. Ask me about hours, prices, or specific services.` },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: input },
      { role: "ai", text: `Based on recent data: ${input.toLowerCase().includes("hour") ? "Open 10am–8pm weekdays, 9am–6pm weekends." : "Most customers report this is available — confirm with the team for your exact request."}` },
    ]);
    setInput("");
  };

  return (
    <Section icon={<Sparkles className="h-4 w-4" />} title="Ask this business">
      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : ""}`}>
            <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{m.text}</div>
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-4 flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything…" className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary/40" />
        <button type="submit" className="rounded-xl bg-primary text-primary-foreground h-10 w-10 flex items-center justify-center hover:opacity-90"><Send className="h-4 w-4" /></button>
      </form>
    </Section>
  );
}

const sampleReviews = [
  { name: "Maya R.", date: "2 days ago", stars: 5, body: "Absolutely loved my cut. Booking was easy and the stylist actually listened. Will be back." },
  { name: "Jordan T.", date: "1 week ago", stars: 5, body: "Perfect balayage. Pricing matched what they quoted online. Highly recommend." },
  { name: "Priya K.", date: "3 weeks ago", stars: 4, body: "Great experience overall, just a bit of a wait past my appointment time." },
];
