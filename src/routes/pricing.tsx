import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Check, Sparkles } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — AskLocal" },
      { name: "description", content: "Free for locals. Powerful tools for business owners. Plans for every size of local business." },
    ],
  }),
  component: PricingPage,
});

const plans = [
  {
    name: "Local",
    price: "Free",
    sub: "For anyone searching",
    cta: "Start asking",
    href: "/signup",
    features: ["Unlimited AI searches", "Save favorites", "Community Q&A", "Mobile app"],
  },
  {
    name: "Business",
    price: "$29",
    sub: "Per month, per location",
    cta: "Claim your business",
    href: "/dashboard",
    featured: true,
    features: ["Verified profile badge", "Edit hours, prices, services", "Answer customer questions", "Photo uploads", "Basic analytics", "Promote 1 special offer"],
  },
  {
    name: "Growth",
    price: "$89",
    sub: "Per month, per location",
    cta: "Talk to sales",
    href: "/contact",
    features: ["Everything in Business", "Sponsored placements", "Advanced analytics + exports", "Booking integrations", "API access", "Priority support"],
  },
];

function PricingPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3 w-3" /> Pricing
          </div>
          <h1 className="font-display text-5xl sm:text-6xl mt-4 leading-[1.05]">Simple plans, real results.</h1>
          <p className="text-muted-foreground text-lg mt-4">Free for everyone who's looking. Tools and visibility for businesses that want to grow.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div key={p.name} className={`relative flex flex-col rounded-3xl border p-7 ${p.featured ? "border-primary bg-card shadow-elegant" : "border-border bg-card"}`}>
              {p.featured && (
                <div className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">Most popular</div>
              )}
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.sub}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-5xl">{p.price}</span>
                {p.price !== "Free" && <span className="text-sm text-muted-foreground">/mo</span>}
              </div>
              <Link to={p.href} className={`mt-6 inline-flex items-center justify-center rounded-xl h-11 px-4 text-sm font-medium ${p.featured ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-border hover:bg-muted"}`}>
                {p.cta}
              </Link>
              <ul className="mt-7 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-primary" : "text-success"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-border bg-muted/40 p-8 sm:p-12 text-center">
          <h2 className="font-display text-3xl">Need a custom plan?</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">For chains and franchises with 10+ locations, we offer custom pricing, dedicated support, and SLA-backed APIs.</p>
          <Link to="/contact" className="mt-5 inline-flex rounded-xl bg-foreground text-background h-11 px-5 items-center text-sm font-medium hover:opacity-90">Contact sales</Link>
        </div>
      </div>
    </SiteLayout>
  );
}
