import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-elegant">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2 L12 22 M2 12 L22 12" opacity="0.3" />
          <circle cx="12" cy="12" r="4" />
          <path d="M15 15 L20 20" />
        </svg>
      </div>
      <span className="font-display text-xl tracking-tight">AskLocal</span>
    </Link>
  );
}
