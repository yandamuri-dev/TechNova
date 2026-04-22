import { Award, Sparkles, Users } from "lucide-react";

export function AuthBranding() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground p-12 overflow-hidden">
      <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur text-xl font-bold">
          T
        </div>
        <span className="text-xl font-semibold tracking-tight">TechNova</span>
      </div>

      <div className="relative space-y-8">
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Connect. Collaborate. Grow.
          </h2>
          <p className="mt-3 text-base text-primary-foreground/80 max-w-md">
            The professional community where members and partners build the future together.
          </p>
        </div>

        <ul className="space-y-4">
          {[
            { icon: Users, text: "Join 5,000+ professionals" },
            { icon: Sparkles, text: "Access exclusive partner programs" },
            { icon: Award, text: "Silver, Gold & Platinum tiers" },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-base font-medium">{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} TechNova. All rights reserved.
      </p>
    </div>
  );
}

export function AuthLogo() {
  return (
    <div className="flex items-center justify-center gap-2 lg:hidden mb-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold">
        T
      </div>
      <span className="text-xl font-semibold tracking-tight">TechNova</span>
    </div>
  );
}
