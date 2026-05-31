import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              Ask anything about local businesses. Get answers powered by AI and your community.
            </p>
          </div>
          <FooterCol title="Product" links={[
            { to: "/search", label: "AI Search" },
            { to: "/qa", label: "Community Q&A" },
            { to: "/pricing", label: "Pricing" },
            { to: "/dashboard", label: "Business Dashboard" },
          ]} />
          <FooterCol title="Company" links={[
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/pricing", label: "For businesses" },
          ]} />
          <FooterCol title="Legal" links={[
            { to: "/about", label: "Privacy" },
            { to: "/about", label: "Terms" },
            { to: "/contact", label: "Trust & safety" },
          ]} />
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 AskLocal, Inc. Made for neighborhoods.</p>
          <p>Powered by community knowledge & AI.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-3">{title}</h4>
      <ul className="space-y-2">
        {links.map((l, i) => (
          <li key={i}>
            <Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
