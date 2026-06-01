import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Check,
  Sparkles,
  Search,
  Clock,
  Wallet,
  MapPin,
  Bot,
  Phone,
  MessageSquare,
  Mail,
  Crown,
  Medal,
} from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Silver & Gold — AskLocal subscriptions" },
      {
        name: "description",
        content:
          "Silver finds the perfect place for your time, budget and intent. Gold goes further — our AI assistant contacts the business and books for you.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3 w-3" /> Subscriptions
          </div>
          <h1 className="font-display text-5xl sm:text-6xl mt-4 leading-[1.05]">
            Stop searching. <span className="gradient-text italic">Start arriving.</span>
          </h1>
          <p className="text-muted-foreground text-lg mt-5">
            Two simple plans built around what locals actually want:{" "}
            <span className="text-foreground font-medium">find the perfect place</span> — or have us{" "}
            <span className="text-foreground font-medium">book it for you</span>.
          </p>
        </div>

        {/* Plans */}
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {/* SILVER */}
          <div className="relative flex flex-col rounded-3xl border border-border bg-card p-8">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-400/15 text-slate-300">
                <Medal className="h-5 w-5" />
              </div>
              <h2 className="font-display text-3xl">Silver</h2>
            </div>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              <span className="text-foreground font-medium">Find the best place</span> for your
              exact need, time and budget — in seconds, in natural language.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl">€4</span>
              <span className="text-sm text-muted-foreground">/month</span>
              <span className="ml-2 rounded-full bg-success/15 text-success px-2 py-0.5 text-[11px] font-semibold">
                €2 for students
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-border bg-muted/30 p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Best Fit Finder
              </div>
              <p className="text-sm mt-1 italic text-foreground/90">
                "Find me a haircut today at 3 PM, €25–€30, near me."
              </p>
              <p className="text-sm mt-2 italic text-foreground/90">
                "Quiet café where I can study this afternoon."
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <Feature icon={Search} text="Natural-language search with real constraints (time, price, intent)" />
              <Feature icon={MapPin} text="Personalised matches near you, ranked by lived experience" />
              <Feature icon={Clock} text="Filters by real-time availability and opening hours" />
              <Feature icon={Wallet} text="Honest price/value scoring — no marketing influence" />
              <Feature icon={Sparkles} text="Unlimited AI questions about any local business" />
            </ul>

            <Link
              to="/signup"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background hover:bg-muted px-4 text-sm font-semibold"
            >
              Start with Silver
            </Link>

            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Solves: "Which place actually fits <em>me</em>, right now?"
            </p>
          </div>

          {/* GOLD */}
          <div className="relative flex flex-col rounded-3xl border-2 border-warm bg-gradient-to-b from-warm/10 via-card to-card p-8 shadow-elegant">
            <div className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-warm text-background px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              <Crown className="h-3 w-3" /> Most powerful
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warm/20 text-warm">
                <Crown className="h-5 w-5" />
              </div>
              <h2 className="font-display text-3xl">Gold</h2>
            </div>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              <span className="text-foreground font-medium">We don't just find it — we book it.</span>{" "}
              Our AI contacts the business, sends the message, handles the reservation.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl">€6</span>
              <span className="text-sm text-muted-foreground">/month</span>
              <span className="ml-2 rounded-full bg-warm/20 text-warm px-2 py-0.5 text-[11px] font-semibold">
                €3 for students
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-warm/30 bg-warm/5 p-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-warm">
                <Bot className="h-3.5 w-3.5" /> AI Booking Assistant
              </div>
              <p className="text-sm mt-2 text-foreground/90">
                Tell us what you want. We message the business, confirm availability, and lock in
                the booking — across:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Channel icon={MessageSquare} label="WhatsApp" />
                <Channel icon={Mail} label="Email" />
                <Channel icon={Phone} label="Phone scripts" />
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2 font-medium">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-warm" />
                <span>Everything in Silver</span>
              </li>
              <Feature icon={Bot} text="AI agent that contacts businesses on your behalf" highlight />
              <Feature icon={MessageSquare} text="Auto-prepared booking messages, sent for you" highlight />
              <Feature icon={Phone} text="Reservation handling via WhatsApp, email or call scripts" highlight />
              <Feature icon={Clock} text="Zero friction: no calling, no messaging, no waiting" highlight />
            </ul>

            <Link
              to="/signup"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-warm text-background hover:opacity-90 px-4 text-sm font-bold"
            >
              Upgrade to Gold
            </Link>

            <p className="mt-3 text-center text-[11px] text-warm/90">
              Solves: "I don't want to deal with it — just book the right one."
            </p>
          </div>
        </div>

        {/* Comparison strip */}
        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          <Pitch
            badge="Silver"
            badgeClass="bg-slate-500/15 text-slate-300"
            title="Best personalised discovery"
            body="You save the hours of scrolling, comparing reviews and second-guessing. Silver gives you the one right answer for your moment."
          />
          <Pitch
            badge="Gold"
            badgeClass="bg-warm/20 text-warm"
            title="Discovery + full automation"
            body="Silver finds it. Gold books it. You skip the call, the message, the awkward bit — and just show up."
          />
        </div>

        {/* FAQ-ish */}
        <div className="mt-16 rounded-3xl border border-border bg-muted/40 p-8 sm:p-12 text-center">
          <h2 className="font-display text-3xl">Business or chain with 10+ locations?</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Custom pricing, dedicated support and SLA-backed APIs for partners and franchises.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex rounded-xl bg-foreground text-background h-11 px-5 items-center text-sm font-medium hover:opacity-90"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </SiteLayout>
  );
}

function Feature({
  icon: Icon,
  text,
  highlight = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  highlight?: boolean;
}) {
  return (
    <li className="flex items-start gap-2.5">
      <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${highlight ? "text-warm" : "text-primary"}`} />
      <span>{text}</span>
    </li>
  );
}

function Channel({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border px-2.5 py-1 text-xs font-medium">
      <Icon className="h-3 w-3 text-warm" />
      {label}
    </span>
  );
}

function Pitch({
  badge,
  badgeClass,
  title,
  body,
}: {
  badge: string;
  badgeClass: string;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${badgeClass}`}>
        {badge}
      </span>
      <h3 className="font-display text-xl mt-3">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{body}</p>
    </div>
  );
}
