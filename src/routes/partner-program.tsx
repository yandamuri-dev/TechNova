import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Check, CheckCircle2, Circle, Download, Award } from "lucide-react";
import { partnerTiers, onboardingSteps } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/partner-program")({
  head: () => ({ meta: [{ title: "Partner Program — TechNova" }] }),
  component: PartnerProgramPage,
});

function PartnerProgramPage() {
  const navigate = useNavigate();
  const completed = onboardingSteps.filter((s) => s.done).length;
  const pct = Math.round((completed / onboardingSteps.length) * 100);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6">
      <PageHeader title="Partner Program" description="Choose your tier, track onboarding, and access your welcome kit." />

      {/* Tier cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {partnerTiers.map((t) => (
          <Card key={t.name} className="relative overflow-hidden p-6">
            <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", t.color)} />
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              <h3 className="text-xl font-bold">{t.name}</h3>
              {t.name === "Gold" && <Badge>Popular</Badge>}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Revenue commitment {t.revenue}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-success" /> {t.accountManager === "No" ? "Self-service support" : `${t.accountManager} account manager`}</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-success" /> {t.marketing} marketing support</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-success" /> {t.bonus} incentive bonus</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-success" /> {t.review} business review</li>
            </ul>
            <Button className="mt-6 w-full" variant="outline" onClick={() => navigate({ to: "/partner-plan" })}>Apply for {t.name}</Button>
          </Card>
        ))}
      </div>

      {/* Comparison table */}
      <Card className="overflow-hidden p-0">
        <div className="border-b border-border p-5">
          <h2 className="text-lg font-semibold">Tier comparison</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-left text-xs font-semibold uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Benefit</th>
                <th className="px-5 py-3">Silver</th>
                <th className="px-5 py-3">Gold</th>
                <th className="px-5 py-3">Platinum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["Revenue commitment", "$10K+", "$50K+", "$200K+"],
                ["Account manager", "No", "Yes", "Senior"],
                ["Marketing support", "Basic", "Standard", "Premium"],
                ["Incentive bonus", "5%", "10%", "15%+"],
                ["Business review cadence", "Annual", "Quarterly", "Monthly"],
              ].map(([label, s, g, p]) => (
                <tr key={label}>
                  <td className="px-5 py-3 font-medium">{label}</td>
                  <td className="px-5 py-3 text-muted-foreground">{s}</td>
                  <td className="px-5 py-3 text-muted-foreground">{g}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Onboarding & welcome kit */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Partner onboarding checklist</h2>
            <span className="text-sm font-medium text-muted-foreground">{completed} / {onboardingSteps.length} complete</span>
          </div>
          <Progress value={pct} className="mb-5" />
          <ol className="space-y-3">
            {onboardingSteps.map((s, idx) => (
              <li key={s.label} className="flex items-start gap-3">
                {s.done ? <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" /> : <Circle className="mt-0.5 h-5 w-5 text-muted-foreground" />}
                <div>
                  <div className={cn("text-sm font-medium", s.done && "line-through text-muted-foreground")}>{idx + 1}. {s.label}</div>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="flex flex-col p-6">
          <h2 className="text-lg font-semibold">Welcome kit</h2>
          <p className="mt-2 text-sm text-muted-foreground">Brand assets, partner agreement, sales playbook, and quickstart guides.</p>
          <div className="mt-4 flex-1 space-y-2">
            {["Partner brand kit (ZIP)", "Sales playbook (PDF)", "Co-marketing templates", "Quickstart guide"].map((d) => (
              <div key={d} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
                <span>{d}</span>
                <Download className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
          <Button className="mt-4">Download full welcome kit</Button>
        </Card>
      </div>
    </div>
  );
}