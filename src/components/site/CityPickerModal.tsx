import { useEffect, useState } from "react";
import { useCity } from "@/lib/city-context";
import { cities, personas } from "@/lib/cities";
import { MapPin, X } from "lucide-react";

export function CityPickerModal() {
  const { cityId, setCity, personaId, setPersona, ready } = useCity();
  const [forceOpen, setForceOpen] = useState(false);

  // Honor ?pickCity=1 in URL so the "change" link reopens this modal.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () => {
      const sp = new URLSearchParams(window.location.search);
      setForceOpen(sp.get("pickCity") === "1");
    };
    check();
    window.addEventListener("popstate", check);
    return () => window.removeEventListener("popstate", check);
  }, []);

  const open = ready && (!cityId || forceOpen);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setForceOpen(false);
    if (typeof window !== "undefined" && window.location.search.includes("pickCity")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("pickCity");
      window.history.replaceState({}, "", url.toString());
    }
  };

  if (!open) return null;



  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card shadow-elegant p-6 sm:p-8">
        {cityId && (
          <button
            onClick={close}
            className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <div className="flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-wider">
          <MapPin className="h-4 w-4" /> Welcome to AskLocal
        </div>
        <h2 className="font-display text-3xl sm:text-4xl mt-2 leading-tight">
          Which city are you exploring?
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">
          We focus on Portugal first — Évora has the deepest, most accurate local data.
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {cities.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setCity(c.id);
                close();
              }}

              className={`group relative overflow-hidden rounded-2xl border text-left transition-all hover:-translate-y-0.5 hover:shadow-elegant ${
                c.priority ? "border-primary/40" : "border-border"
              }`}
            >
              <div className="aspect-[4/3] bg-muted overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5">
                  <span>{c.flag}</span>
                  <span className="font-semibold text-sm">{c.name}</span>
                  {c.priority && (
                    <span className="ml-auto text-[10px] rounded-full bg-primary/10 text-primary px-1.5 py-0.5">
                      Priority
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{c.tagline}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Who are you? (optional — tunes every answer)
          </p>
          <div className="flex flex-wrap gap-2">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setPersona(p.id)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  personaId === p.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/40"
                }`}
              >
                {p.emoji} {p.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-muted-foreground mt-6">
          You can change your city and persona any time from the top bar.
        </p>
      </div>
    </div>
  );
}

export function CitySwitcher({ onClose }: { onClose: () => void }) {
  const { cityId, setCity, personaId, setPersona } = useCity();
  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card shadow-elegant p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
        <h2 className="font-display text-2xl">Change city & persona</h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {cities.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setCity(c.id);
                onClose();
              }}
              className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                cityId === c.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="flex items-center gap-1">
                <span>{c.flag}</span>
                <span className="font-medium">{c.name}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">{c.country}</p>
            </button>
          ))}
        </div>
        <div className="mt-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Persona
          </p>
          <div className="flex flex-wrap gap-2">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setPersona(p.id)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  personaId === p.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/40"
                }`}
              >
                {p.emoji} {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
