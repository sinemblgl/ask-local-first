import { Link } from "@tanstack/react-router";
import { Moon, Sun, Menu, X, MapPin } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/lib/theme";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useResolvedCity, useResolvedPersona } from "@/lib/city-context";
import { CitySwitcher } from "./CityPickerModal";

const links = [
  { to: "/search", label: "Ask AI" },
  { to: "/compare", label: "Compare" },
  { to: "/qa", label: "Community" },
  { to: "/pricing", label: "Pricing" },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [switcher, setSwitcher] = useState(false);
  const city = useResolvedCity();
  const persona = useResolvedPersona();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Logo />
            <button
              onClick={() => setSwitcher(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium hover:border-primary/40"
            >
              <MapPin className="h-3 w-3 text-primary" />
              {city.flag} {city.name}
              <span className="text-muted-foreground">· {persona.emoji} {persona.label}</span>
            </button>
            <nav className="hidden md:flex items-center gap-5">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden sm:inline-flex">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link to="/signup" className="hidden sm:inline-flex">
              <Button size="sm">Get started</Button>
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-4 py-4 space-y-1">
              <button
                onClick={() => {
                  setSwitcher(true);
                  setOpen(false);
                }}
                className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm hover:bg-muted"
              >
                <MapPin className="h-4 w-4 text-primary" />
                {city.flag} {city.name} · {persona.emoji} {persona.label}
              </button>
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-3">
                <Link to="/login" className="flex-1">
                  <Button variant="outline" className="w-full" size="sm">Sign in</Button>
                </Link>
                <Link to="/signup" className="flex-1">
                  <Button className="w-full" size="sm">Get started</Button>
                </Link>
              </div>
              <button
                onClick={toggle}
                className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm hover:bg-muted"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
            </div>
          </div>
        )}
      </header>
      {switcher && <CitySwitcher onClose={() => setSwitcher(false)} />}
    </>
  );
}
