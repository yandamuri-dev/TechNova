import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, BadgeCheck, ShieldCheck } from "lucide-react";
import { certifications } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/certifications")({
  head: () => ({ meta: [{ title: "Certifications — TechNova" }] }),
  component: CertificationsPage,
});

function CertificationsPage() {
  const earned = certifications.filter((c) => c.earned);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6">
      <PageHeader title="Certifications" description="Validate your expertise and unlock higher partner tiers." />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c) => (
          <Card key={c.level} className="flex flex-col p-6 transition-shadow hover:shadow-md">
            <div className={cn("mx-auto flex h-20 w-20 items-center justify-center rounded-full", c.color)}>
              <Award className="h-10 w-10" />
            </div>
            <h3 className="mt-4 text-center text-lg font-semibold">{c.level}</h3>
            <p className="mt-2 flex-1 text-center text-sm text-muted-foreground">{c.description}</p>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" />
              Valid {c.validity}
            </div>
            {c.earned ? (
              <Badge className="mx-auto mt-3 bg-success">Earned</Badge>
            ) : (
              <Button className="mt-4 w-full">Enroll</Button>
            )}
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Earned badges</h2>
        <div className="flex flex-wrap gap-4">
          {earned.map((b) => (
            <div key={b.level} className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-4 py-3">
              <BadgeCheck className="h-6 w-6 text-accent" />
              <div>
                <div className="text-sm font-semibold">{b.level} Partner</div>
                <div className="text-xs text-muted-foreground">Earned • Valid {b.validity}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}