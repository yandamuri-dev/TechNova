import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { AuthBranding, AuthLogo } from "@/components/AuthBranding";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

type Errors = Partial<Record<
  "name" | "email" | "password" | "confirm" | "company" | "title" | "joinAs" | "terms",
  string
>>;

function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirm: "",
    company: "", title: "", joinAs: "" as "" | "Individual Professional" | "Company" | "Partner",
  });
  const [terms, setTerms] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!form.email) next.email = "Work email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.password) next.password = "Password is required";
    else if (form.password.length < 8) next.password = "At least 8 characters";
    if (form.confirm !== form.password) next.confirm = "Passwords don't match";
    if (!form.company.trim()) next.company = "Company name is required";
    if (!form.title.trim()) next.title = "Job title is required";
    if (!form.joinAs) next.joinAs = "Select an option";
    if (!terms) next.terms = "You must accept the terms";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => {
      signup({ name: form.name, email: form.email });
      navigate({ to: "/" });
    }, 500);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2 bg-background">
      <AuthBranding />
      <div className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <AuthLogo />
          <div className="mb-6">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-4 group transition"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Login
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Join the TechNova professional community
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <Field label="Full name" error={errors.name}>
              <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Doe" />
            </Field>

            <Field label="Work email" error={errors.email}>
              <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="jane@company.com" />
            </Field>

            <Field label="Password" error={errors.password}>
              <div className="relative">
                <Input
                  type={showPwd ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  className="pr-10"
                  placeholder="At least 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>

            <Field label="Confirm password" error={errors.confirm}>
              <Input
                type={showPwd ? "text" : "password"}
                value={form.confirm}
                onChange={(e) => set("confirm", e.target.value)}
                placeholder="Re-enter password"
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Company" error={errors.company}>
                <Input value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Acme Inc." />
              </Field>
              <Field label="Job title" error={errors.title}>
                <Input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Product Manager" />
              </Field>
            </div>

            <Field label="I am joining as" error={errors.joinAs}>
              <Select value={form.joinAs} onValueChange={(v) => set("joinAs", v as typeof form.joinAs)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Individual Professional">Individual Professional</SelectItem>
                  <SelectItem value="Company">Company</SelectItem>
                  <SelectItem value="Partner">Partner</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <div>
              <label className="flex items-start gap-2 text-sm">
                <Checkbox checked={terms} onCheckedChange={(v) => setTerms(!!v)} id="terms" className="mt-0.5" />
                <span>
                  I agree to TechNova's{" "}
                  <a className="text-primary hover:underline" href="#">Terms</a> and{" "}
                  <a className="text-primary hover:underline" href="#">Privacy Policy</a>
                </span>
              </label>
              {errors.terms && <p className="mt-1 text-xs text-destructive">{errors.terms}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Creating account…" : "Create Account"}
            </Button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">or</span>
              </div>
            </div>

            <Button type="button" variant="outline" className="w-full">Continue with Google</Button>
            <Button type="button" variant="outline" className="w-full">Continue with LinkedIn</Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
