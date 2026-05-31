import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ArrowUp, MessageCircle, BadgeCheck, Sparkles, Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/qa")({
  head: () => ({
    meta: [
      { title: "Community Q&A — AskLocal" },
      { name: "description", content: "Ask and answer questions about local businesses. Earn reputation by helping your neighbors." },
    ],
  }),
  component: QaPage,
});

const questions = [
  { id: 1, q: "Cheapest place for an emergency tooth extraction in SoMa?", tag: "Dental", votes: 24, answers: 7, verified: true, ai: true, body: "Bit of a panic — sharp pain since this morning. Need somewhere that takes Delta Dental and can see me today." },
  { id: 2, q: "Which Mission salon does the best curtain bangs?", tag: "Hair", votes: 18, answers: 12, verified: false, ai: true, body: "Specifically for fine hair. Willing to spend up to $100." },
  { id: 3, q: "Is Fog City Fitness worth the membership for someone who only does cardio?", tag: "Fitness", votes: 11, answers: 4, verified: true, ai: false, body: "Comparing it against the YMCA two blocks away." },
  { id: 4, q: "Vegan-friendly brunch in Hayes Valley that doesn't have a 2hr wait?", tag: "Food", votes: 32, answers: 15, verified: false, ai: true, body: "Group of 4, this Sunday." },
  { id: 5, q: "Honest mechanic for a BMW — under $200 oil change?", tag: "Auto", votes: 9, answers: 5, verified: true, ai: false, body: "Last place quoted me $340. Feels excessive." },
];

const tags = ["All", "Hair", "Dental", "Food", "Fitness", "Auto", "Beauty", "Coffee"];

function QaPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? questions : questions.filter((q) => q.tag === active);

  return (
    <SiteLayout>
      <div className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-display text-4xl sm:text-5xl">Community Q&A</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">Ask questions about local businesses. Get answers from neighbors, verified locals, and business owners themselves.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 h-11">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input className="flex-1 bg-transparent outline-none text-sm" placeholder="Search questions…" />
            </div>
            <Link to="/search" search={{ q: "" }} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary text-primary-foreground h-11 px-5 text-sm font-medium hover:opacity-90">
              <Sparkles className="h-4 w-4" /> Ask a question
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((t) => (
            <button key={t} onClick={() => setActive(t)} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${active === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"}`}>{t}</button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((q) => (
            <article key={q.id} className="group rounded-2xl border border-border bg-card p-5 hover:border-primary/30 transition-colors">
              <div className="flex gap-4">
                <div className="flex flex-col items-center gap-1 pt-1">
                  <button className="flex flex-col items-center text-muted-foreground hover:text-primary">
                    <ArrowUp className="h-4 w-4" />
                    <span className="text-sm font-semibold">{q.votes}</span>
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-primary">{q.tag}</span>
                    {q.verified && <span className="inline-flex items-center gap-0.5 text-[11px] text-primary"><BadgeCheck className="h-3 w-3" /> Verified answer</span>}
                    {q.ai && <span className="inline-flex items-center gap-0.5 text-[11px] text-warm"><Sparkles className="h-3 w-3" /> AI answered</span>}
                  </div>
                  <h2 className="font-semibold leading-snug group-hover:text-primary transition-colors">{q.q}</h2>
                  <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">{q.body}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" /> {q.answers} answers</span>
                    <span>·</span>
                    <span>Asked 2 days ago by Sam K.</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
