import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — AskLocal" }] }),
  component: () => <AuthPage mode="login" />,
});

export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  return (
    <SiteLayout hideFooter>
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="flex justify-center mb-8"><Logo /></div>
        <div className="rounded-3xl border border-border bg-card p-7 shadow-elegant">
          <h1 className="font-display text-3xl">{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p className="text-sm text-muted-foreground mt-1">{isSignup ? "Free forever for locals." : "Sign in to continue."}</p>

          <form className="mt-6 space-y-3">
            {isSignup && <Input label="Name" placeholder="Jane Smith" />}
            <Input label="Email" type="email" placeholder="you@neighborhood.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <button type="submit" className="w-full rounded-xl bg-primary text-primary-foreground h-11 text-sm font-medium hover:opacity-90 mt-2">
              {isSignup ? "Create account" : "Sign in"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" /> or <div className="flex-1 h-px bg-border" />
          </div>

          <button className="w-full rounded-xl border border-border h-11 text-sm font-medium hover:bg-muted flex items-center justify-center gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A10.99 10.99 0 0 0 12 23z"/><path fill="#FBBC04" d="M5.84 14.09a6.6 6.6 0 0 1 0-4.19V7.07H2.18a10.99 10.99 0 0 0 0 9.85l3.66-2.83z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </button>

          <p className="text-xs text-muted-foreground text-center mt-6">
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <Link to={isSignup ? "/login" : "/signup"} className="text-primary hover:underline font-medium">{isSignup ? "Sign in" : "Sign up"}</Link>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1.5">{label}</label>
      <input {...props} className="w-full rounded-xl border border-border bg-background px-3.5 h-11 text-sm outline-none focus:border-primary/40" />
    </div>
  );
}
