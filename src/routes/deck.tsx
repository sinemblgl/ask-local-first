import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import {
  Sparkles,
  MapPin,
  Users,
  MessageCircleQuestion,
  ShieldCheck,
  Crown,
  Star,
  ArrowRight,
  ArrowLeft,
  Home,
} from "lucide-react";
import { cities } from "@/lib/cities";

export const Route = createFileRoute("/deck")({
  head: () => ({
    meta: [
      { title: "AskLocal — Pitch Deck" },
      {
        name: "description",
        content:
          "AskLocal in 10 slides: hyperlocal AI for real answers about real local businesses.",
      },
      { property: "og:title", content: "AskLocal — Pitch Deck" },
      {
        property: "og:description",
        content: "Hyperlocal AI for Évora, Lisbon, Porto and beyond.",
      },
    ],
  }),
  component: DeckPage,
});

type Slide = {
  key: string;
  render: () => React.ReactNode;
};

const slides: Slide[] = [
  {
    key: "cover",
    render: () => (
      <div className="text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium text-muted-foreground mb-8">
          <Sparkles className="h-3 w-3 text-primary" /> Pitch deck · 2026
        </div>
        <h1 className="font-display text-6xl sm:text-8xl leading-[1.02]">
          Ask anything about a <span className="gradient-text italic">local business.</span>
        </h1>
        <p className="mt-8 text-xl text-muted-foreground">
          Hyperlocal AI for Évora, Lisbon, Porto, Rome, Milan, Madrid &amp; Barcelona.
        </p>
      </div>
    ),
  },
  {
    key: "problem",
    render: () => (
      <div className="max-w-4xl">
        <Kicker>The problem</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">
          Google tells you <span className="italic">categories</span>. You need answers
          about <span className="gradient-text italic">that</span> place.
        </h2>
        <ul className="mt-10 space-y-4 text-lg text-muted-foreground">
          <Bullet>“Hair salons usually charge…” isn’t useful.</Bullet>
          <Bullet>Reviews are gamed; marketing copy lies.</Bullet>
          <Bullet>Tourists, students and locals get the same answer.</Bullet>
        </ul>
      </div>
    ),
  },
  {
    key: "solution",
    render: () => (
      <div className="max-w-4xl">
        <Kicker>The solution</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">
          Business-specific answers, grounded in real local experience.
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
          AskLocal blends reviews, Instagram, TikTok, Reddit and on-the-ground signal into
          honest answers — including the trade-offs.
        </p>
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          <Pill icon={<Sparkles className="h-4 w-4" />} label="Specific, not generic" />
          <Pill icon={<ShieldCheck className="h-4 w-4" />} label="Honest trade-offs" />
          <Pill icon={<Users className="h-4 w-4" />} label="Tuned to you" />
        </div>
      </div>
    ),
  },
  {
    key: "cities",
    render: () => (
      <div className="max-w-5xl w-full">
        <Kicker>Where we operate</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">7 cities. Évora leads.</h2>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cities.map((c) => (
            <div
              key={c.id}
              className={`rounded-2xl border p-4 ${
                c.priority
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{c.flag}</span>
                <span className="font-semibold">{c.name}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{c.country}</p>
              {c.priority && (
                <p className="text-[10px] font-semibold text-primary mt-2 uppercase tracking-wide">
                  Priority
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "people-like-me",
    render: () => (
      <div className="max-w-4xl">
        <Kicker>People Like Me</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">
          Filter reality by <span className="italic">who you are</span>.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          {["Student", "Tourist", "Remote worker", "Parent", "Budget", "Luxury"].map(
            (p) => (
              <span
                key={p}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm"
              >
                {p}
              </span>
            ),
          )}
        </div>
        <p className="mt-8 text-lg text-muted-foreground italic">
          “Based on experiences from 214 students, this café is one of the most
          recommended study spots in the area.”
        </p>
      </div>
    ),
  },
  {
    key: "locals-pick",
    render: () => (
      <div className="max-w-4xl">
        <Kicker>Locals’ Pick</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">
          Ranked by people who <span className="italic">actually live there</span>.
        </h2>
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          <Stat label="Quality" value="9.2" />
          <Stat label="Price/perf." value="8.7" />
          <Stat label="Kindness" value="9.4" />
        </div>
        <p className="mt-8 text-muted-foreground">
          Tourist-trap signals get penalised. Family-run, neighbourhood places rise.
        </p>
      </div>
    ),
  },
  {
    key: "compare",
    render: () => (
      <div className="max-w-4xl">
        <Kicker>Compare</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">
          Side-by-side, by category.
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          Restaurants, cafés, hair salons, gyms, dentists. Pick two, see the trade-offs.
        </p>
      </div>
    ),
  },
  {
    key: "pricing",
    render: () => (
      <div className="max-w-5xl w-full">
        <Kicker>Business model</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">Silver &amp; Gold.</h2>
        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-border bg-card p-8">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-muted-foreground" />
              <h3 className="text-2xl font-semibold">Silver</h3>
            </div>
            <p className="mt-2 text-4xl font-display">€4<span className="text-base text-muted-foreground">/mo</span></p>
            <p className="mt-4 text-sm text-muted-foreground">
              Best Fit Finder — natural-language search for the right slot, price and vibe.
            </p>
          </div>
          <div className="rounded-3xl border-2 border-primary bg-primary/5 p-8 shadow-elegant">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-primary" />
              <h3 className="text-2xl font-semibold">Gold</h3>
            </div>
            <p className="mt-2 text-4xl font-display">€6<span className="text-base text-muted-foreground">/mo</span></p>
            <p className="mt-4 text-sm text-muted-foreground">
              AI Booking Assistant — we contact the business for you. WhatsApp, email, phone.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "why-now",
    render: () => (
      <div className="max-w-4xl">
        <Kicker>Why now</Kicker>
        <h2 className="font-display text-5xl sm:text-6xl mt-3">
          Local discovery is broken — and finally fixable.
        </h2>
        <ul className="mt-10 space-y-4 text-lg text-muted-foreground">
          <Bullet>LLMs make per-business reasoning cheap.</Bullet>
          <Bullet>Social signal (TikTok, Reddit) finally beats SEO spam.</Bullet>
          <Bullet>Travellers and remote workers expect personalisation.</Bullet>
        </ul>
      </div>
    ),
  },
  {
    key: "cta",
    render: () => (
      <div className="text-center max-w-3xl">
        <Kicker center>Thank you</Kicker>
        <h2 className="font-display text-6xl sm:text-7xl mt-4">
          Ask <span className="gradient-text italic">anything</span>. Locally.
        </h2>
        <p className="mt-8 text-lg text-muted-foreground">
          Try the live product — start with Évora.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground font-medium hover:shadow-glow transition-shadow"
        >
          <Home className="h-4 w-4" /> Open AskLocal
        </Link>
      </div>
    ),
  },
];

function Kicker({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full bg-warm/15 text-warm px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
        center ? "" : ""
      }`}
    >
      {children}
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
      <span>{children}</span>
    </li>
  );
}

function Pill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3">
      <span className="text-primary">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-center">
      <p className="font-display text-5xl gradient-text">{value}</p>
      <p className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
        {label}
      </p>
    </div>
  );
}

function DeckPage() {
  const [i, setI] = useState(0);
  const total = slides.length;

  const next = useCallback(() => setI((v) => Math.min(v + 1, total - 1)), [total]);
  const prev = useCallback(() => setI((v) => Math.max(v - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        setI(0);
      } else if (e.key === "End") {
        setI(total - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, total]);

  const slide = slides[i];

  return (
    <div className="relative min-h-screen w-full overflow-hidden gradient-hero bg-background">
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <MapPin className="h-3.5 w-3.5 text-primary" /> AskLocal
        </Link>
        <div className="text-xs font-mono text-muted-foreground">
          {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      {/* Slide */}
      <div
        key={slide.key}
        className="relative z-0 flex min-h-screen items-center justify-center px-8 sm:px-16 animate-fade-in"
      >
        {slide.render()}
      </div>

      {/* Progress */}
      <div className="absolute bottom-20 inset-x-0 z-10 flex justify-center gap-1.5 px-6">
        {slides.map((s, idx) => (
          <button
            key={s.key}
            onClick={() => setI(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === i ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Nav */}
      <div className="absolute bottom-6 inset-x-0 z-10 flex items-center justify-center gap-3">
        <button
          onClick={prev}
          disabled={i === 0}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card/80 backdrop-blur px-4 py-2 text-sm disabled:opacity-40 hover:border-primary/40"
        >
          <ArrowLeft className="h-4 w-4" /> Prev
        </button>
        <button
          onClick={next}
          disabled={i === total - 1}
          className="inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-40 hover:shadow-glow transition-shadow"
        >
          Next <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="absolute bottom-6 right-6 z-10 hidden md:block text-[10px] uppercase tracking-widest text-muted-foreground">
        ← → to navigate
      </div>
    </div>
  );
}
