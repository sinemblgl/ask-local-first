import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AskLocal" },
      { name: "description", content: "We're building the answer engine for your neighborhood." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20">
        <p className="text-xs font-medium text-primary uppercase tracking-wider">About AskLocal</p>
        <h1 className="font-display text-5xl sm:text-6xl mt-3 leading-[1.05]">An answer engine for your neighborhood.</h1>
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-foreground/85">
          <p>Finding local information online has never been worse. You bounce between Google Maps, Yelp, six websites, an Instagram bio, and a Reddit thread from 2019 — just to find out if a salon is open and how much a haircut costs.</p>
          <p>AskLocal is the opposite. One question, one answer, with sources you can verify. Built on top of every public data source we can find, every business owner who claims their profile, and every local who helps out their neighbors.</p>
          <p>We started because we missed knowing our neighborhood. We're building a tool that helps you actually know it.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-3 gap-4">
          {[
            { k: "2.4M", v: "questions answered monthly" },
            { k: "180K", v: "businesses indexed" },
            { k: "94%", v: "average answer confidence" },
          ].map((s) => (
            <div key={s.k} className="rounded-2xl border border-border bg-card p-5">
              <div className="font-display text-3xl text-primary">{s.k}</div>
              <p className="text-sm text-muted-foreground mt-1">{s.v}</p>
            </div>
          ))}
        </div>
      </article>
    </SiteLayout>
  ),
});
