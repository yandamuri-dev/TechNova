import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2, Shield, Users, TrendingUp, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

const stats = [
  { value: "5,000+", label: "Professionals" },
  { value: "500+", label: "Partners" },
  { value: "3", label: "Partner Tiers" },
  { value: "95%", label: "Satisfaction" },
];

const testimonials = [
  { name: "Sarah Chen", role: "VP Partnerships, Helix", avatar: "SC", text: "TechNova transformed how we manage our partner ecosystem." },
  { name: "David Kumar", role: "Solutions Architect", avatar: "DK", text: "The certification program helped us close 3x more enterprise deals." },
];

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!email) next.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email";
    if (!password) next.password = "Password is required";
    else if (password.length < 6) next.password = "Password must be at least 6 characters";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => { login(email, password); navigate({ to: "/" }); }, 500);
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── LEFT PANEL ── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0f2d6b 0%, #1E4D9B 40%, #1a6fa8 70%, #0e8a7a 100%)" }}>

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)", backgroundSize: "48px 48px" }} />

        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)" }} />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)" }} />

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center border border-white/30">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">TechNova</span>
          </div>

          {/* Main content */}
          <div className="flex-1 flex flex-col justify-center mt-16">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-6 w-fit border border-white/20">
              <Shield className="h-3.5 w-3.5 text-white/80" />
              <span className="text-white/90 text-xs font-medium">Enterprise-grade Professional Network</span>
            </div>

            <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-4">
              Connect.<br />Collaborate.<br />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #7dd3fc, #34d399)" }}>Grow.</span>
            </h1>

            <p className="text-white/70 text-base leading-relaxed max-w-sm mb-10">
              The professional community where industry leaders, partners, and innovators build the future together.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-10">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/10 backdrop-blur rounded-xl p-3 border border-white/15 text-center">
                  <div className="text-white font-bold text-lg leading-none">{s.value}</div>
                  <div className="text-white/60 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="space-y-3 mb-10">
              {[
                { icon: <Users className="h-4 w-4" />, text: "Professional profiles & networking" },
                { icon: <TrendingUp className="h-4 w-4" />, text: "Silver, Gold & Platinum partner tiers" },
                { icon: <Award className="h-4 w-4" />, text: "Industry certifications & training" },
              ].map((f) => (
                <div key={f.text} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center text-white/80 flex-shrink-0">
                    {f.icon}
                  </div>
                  <span className="text-white/80 text-sm">{f.text}</span>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/15">
              <p className="text-white/85 text-sm italic leading-relaxed mb-3">
                "{testimonials[0].text}"
              </p>
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold border border-white/30">
                  {testimonials[0].avatar}
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">{testimonials[0].name}</div>
                  <div className="text-white/60 text-xs">{testimonials[0].role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-white/40 text-xs">© 2026 TechNova. All rights reserved.</div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="h-8 w-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1E4D9B, #2E86C1)" }}>
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-gray-900">TechNova</span>
          </div>
          <div className="hidden lg:block" />
          <p className="text-sm text-gray-500">
            New to TechNova?{" "}
            <Link to="/signup" className="font-semibold text-blue-600 hover:text-blue-700">
              Create account
            </Link>
          </p>
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-md">

            {/* Header */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 rounded-full px-3 py-1 text-xs font-medium mb-4 border border-blue-100">
                <Shield className="h-3 w-3" /> Secure Sign In
              </div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back</h1>
              <p className="mt-2 text-gray-500 text-sm">Sign in to access your TechNova workspace</p>
            </div>

            {/* Social buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition shadow-sm">
                <GoogleIcon /> Google
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition shadow-sm">
                <LinkedInIcon /> LinkedIn
              </button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-gray-50 px-3 text-gray-400 font-medium">or sign in with email</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`h-11 rounded-xl border-gray-200 bg-white focus:border-blue-500 focus:ring-blue-500 ${errors.email ? "border-red-400" : ""}`}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="text-xs text-red-500 flex items-center gap-1">⚠ {errors.email}</p>}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700">Password</Label>
                  <Link to="/forgot-password" className="text-xs font-medium text-blue-600 hover:text-blue-700">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPwd ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`h-11 rounded-xl border-gray-200 bg-white pr-10 focus:border-blue-500 ${errors.password ? "border-red-400" : ""}`}
                    aria-invalid={!!errors.password}
                  />
                  <button type="button" onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition">
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500 flex items-center gap-1">⚠ {errors.password}</p>}
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2">
                <Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(!!v)} />
                <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">Keep me signed in for 30 days</label>
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="w-full h-11 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition hover:opacity-90 disabled:opacity-70 shadow-md mt-2"
                style={{ background: "linear-gradient(135deg, #1E4D9B, #2E86C1)" }}>
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading ? "Signing in…" : "Sign in to TechNova"}
              </button>
            </form>

            {/* Trust badges */}
            <div className="mt-8 flex items-center justify-center gap-6">
              {["SOC 2 Compliant", "256-bit SSL", "GDPR Ready"].map((badge) => (
                <div key={badge} className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Shield className="h-3 w-3 text-green-500" />
                  {badge}
                </div>
              ))}
            </div>

            {/* Sign up link */}
            <p className="mt-6 text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link to="/signup" className="font-semibold text-blue-600 hover:text-blue-700">
                Sign up free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.66 4.1-5.5 4.1-3.31 0-6-2.74-6-6.1s2.69-6.1 6-6.1c1.88 0 3.14.8 3.86 1.49l2.63-2.54C16.81 3.3 14.62 2.4 12 2.4 6.86 2.4 2.7 6.56 2.7 11.7s4.16 9.3 9.3 9.3c5.37 0 8.93-3.78 8.93-9.1 0-.61-.07-1.07-.16-1.7H12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="#0A66C2">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}
