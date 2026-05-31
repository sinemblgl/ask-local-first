import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TrendingUp, Eye, MessageCircle, Star, Plus, BadgeCheck, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Business Dashboard — AskLocal" },
      { name: "description", content: "Manage your business profile, answer questions, and see your analytics." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-primary uppercase tracking-wider flex items-center gap-1.5"><BadgeCheck className="h-3.5 w-3.5" /> Verified business</p>
            <h1 className="font-display text-4xl mt-1">Luna Hair Studio</h1>
            <p className="text-muted-foreground text-sm mt-1">Mission District · Hair Salon</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-border h-10 px-4 text-sm font-medium hover:bg-muted">
              <Plus className="h-4 w-4" /> Add offer
            </button>
            <Link to="/business/$id" params={{ id: "luna-cuts" }} className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-primary-foreground h-10 px-4 text-sm font-medium hover:opacity-90">
              View public profile <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Stat icon={<Eye className="h-4 w-4" />} label="Profile views" value="3,241" delta="+12%" />
          <Stat icon={<MessageCircle className="h-4 w-4" />} label="AI mentions" value="892" delta="+34%" />
          <Stat icon={<Star className="h-4 w-4" />} label="Avg rating" value="4.9" delta="+0.1" />
          <Stat icon={<TrendingUp className="h-4 w-4" />} label="New customers" value="64" delta="+8" />
        </div>

        {/* Body */}
        <div className="mt-6 grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <Card title="Recent questions about you">
              <div className="divide-y divide-border">
                {[
                  { q: "Do you do silk press?", time: "2h ago", status: "Needs reply" },
                  { q: "How much is a balayage refresh?", time: "5h ago", status: "AI replied — verify" },
                  { q: "Are you open Memorial Day?", time: "1d ago", status: "Replied" },
                ].map((r, i) => (
                  <div key={i} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{r.q}</p>
                      <p className="text-xs text-muted-foreground">{r.time}</p>
                    </div>
                    <span className={`text-[11px] rounded-full px-2 py-0.5 font-medium shrink-0 ${
                      r.status === "Replied" ? "bg-success/10 text-success" :
                      r.status === "Needs reply" ? "bg-warm/15 text-warm" : "bg-primary/10 text-primary"
                    }`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Traffic this week">
              <div className="flex items-end gap-2 h-40">
                {[40, 65, 55, 80, 90, 70, 95].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full rounded-t-md bg-primary/20 hover:bg-primary transition-colors" style={{ height: `${h}%` }} />
                    <span className="text-[10px] text-muted-foreground">{["M","T","W","T","F","S","S"][i]}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card title="Profile completeness">
              <div className="space-y-3">
                <Progress label="Hours & contact" pct={100} />
                <Progress label="Services & pricing" pct={85} />
                <Progress label="Photos (8/12)" pct={66} />
                <Progress label="Verified responses" pct={40} />
              </div>
            </Card>

            <Card title="Verify AI-generated info">
              <p className="text-sm text-muted-foreground mb-3">Confirm these facts so customers see them as verified.</p>
              <ul className="space-y-2">
                {["Open Mondays 10am–7pm", "Walk-ins after 4pm", "Accepts Apple Pay"].map((s) => (
                  <li key={s} className="flex items-center justify-between text-sm rounded-lg bg-muted/50 px-3 py-2">
                    <span>{s}</span>
                    <button className="text-xs text-primary hover:underline">Confirm</button>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function Stat({ icon, label, value, delta }: { icon: React.ReactNode; label: string; value: string; delta: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between text-muted-foreground">
        <div className="flex items-center gap-1.5 text-xs">{icon}{label}</div>
        <span className="text-[11px] font-medium text-success">{delta}</span>
      </div>
      <p className="font-display text-3xl mt-2">{value}</p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="font-semibold mb-4">{title}</h2>
      {children}
    </section>
  );
}

function Progress({ label, pct }: { label: string; pct: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span>{label}</span>
        <span className="text-muted-foreground">{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
