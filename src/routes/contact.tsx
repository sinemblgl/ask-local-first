import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Mail, MessageSquare, Building2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AskLocal" },
      { name: "description", content: "Get in touch with our team." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20">
        <p className="text-xs font-medium text-primary uppercase tracking-wider">Contact</p>
        <h1 className="font-display text-5xl mt-3">We'd love to hear from you.</h1>
        <div className="mt-12 grid lg:grid-cols-3 gap-4 mb-10">
          {[
            { i: Mail, t: "General", d: "hello@asklocal.io" },
            { i: Building2, t: "Sales", d: "sales@asklocal.io" },
            { i: MessageSquare, t: "Support", d: "support@asklocal.io" },
          ].map(({ i: I, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-5">
              <I className="h-5 w-5 text-primary" />
              <p className="font-medium mt-3">{t}</p>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <form className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-4 max-w-2xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" placeholder="Jane Smith" />
            <Field label="Email" placeholder="jane@business.com" type="email" />
          </div>
          <Field label="Subject" placeholder="How can we help?" />
          <div>
            <label className="text-sm font-medium block mb-1.5">Message</label>
            <textarea rows={5} className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary/40" placeholder="Tell us a bit about what you're looking for…" />
          </div>
          <button type="submit" className="inline-flex items-center rounded-xl bg-primary text-primary-foreground h-11 px-5 text-sm font-medium hover:opacity-90">Send message</button>
        </form>
      </div>
    </SiteLayout>
  ),
});

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1.5">{label}</label>
      <input type={type} placeholder={placeholder} className="w-full rounded-xl border border-border bg-background px-3.5 h-11 text-sm outline-none focus:border-primary/40" />
    </div>
  );
}
