import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export function SearchBar({ initial = "", size = "lg" }: { initial?: string; size?: "lg" | "md" }) {
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate({ to: "/search", search: { q } });
  };

  const isLarge = size === "lg";

  return (
    <form
      onSubmit={onSubmit}
      className={`group relative w-full rounded-2xl border border-border bg-card shadow-elegant transition-all focus-within:border-primary/40 focus-within:shadow-glow ${isLarge ? "p-2" : "p-1.5"}`}
    >
      <div className="flex items-center gap-3">
        <div className={`flex items-center justify-center rounded-xl bg-primary/10 text-primary ${isLarge ? "h-12 w-12" : "h-9 w-9"}`}>
          <Sparkles className={isLarge ? "h-5 w-5" : "h-4 w-4"} />
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask anything about a local business…"
          className={`flex-1 bg-transparent outline-none placeholder:text-muted-foreground ${isLarge ? "text-base sm:text-lg py-2" : "text-sm py-1.5"}`}
        />
        <button
          type="submit"
          className={`inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 font-medium text-primary-foreground transition-all hover:opacity-90 ${isLarge ? "h-12 text-sm" : "h-9 text-sm"}`}
        >
          Ask <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
