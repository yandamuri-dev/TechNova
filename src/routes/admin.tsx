import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { TrendingUp, CheckCircle2 } from "lucide-react";
import { adminKpis, roadmap, funnel, userGrowth } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard — TechNova" }] }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const maxFunnel = Math.max(...funnel.map((f) => f.value));

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <PageHeader title="Admin Dashboard" description="Platform health, partner performance, and program KPIs." />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-3">
        {adminKpis.map((k) => (
          <Card key={k.label} className="p-4">
            <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{k.label}</div>
            <div className="mt-1 text-2xl font-bold">{k.value}</div>
            <div className="mt-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Target: {k.target}</span>
              <span className="flex items-center gap-1 text-success"><TrendingUp className="h-3 w-3" />{k.trend}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 text-base font-semibold">Monthly active users</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <AreaChart data={userGrowth}>
                <defs>
                  <linearGradient id="ug" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.42 0.14 257)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.42 0.14 257)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 250)" />
                <XAxis dataKey="month" stroke="oklch(0.5 0.02 250)" fontSize={12} />
                <YAxis stroke="oklch(0.5 0.02 250)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)" }} />
                <Area type="monotone" dataKey="users" stroke="oklch(0.42 0.14 257)" fill="url(#ug)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-base font-semibold">Community engagement funnel</h2>
          <div className="space-y-3">
            {funnel.map((f) => {
              const pct = (f.value / maxFunnel) * 100;
              return (
                <div key={f.stage}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium">{f.stage}</span>
                    <span className="text-muted-foreground">{f.value.toLocaleString()}</span>
                  </div>
                  <div className="h-8 w-full rounded-md bg-secondary">
                    <div
                      className="h-full rounded-md transition-all"
                      style={{ width: `${pct}%`, backgroundColor: f.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Awareness → Engagement → Retention → Advocacy. Conversion to advocacy: <span className="font-semibold text-foreground">7.9%</span></p>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="mb-4 text-base font-semibold">Launch roadmap progress</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {roadmap.map((r) => (
            <div key={r.phase} className="rounded-lg border border-border p-4">
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{r.phase}</Badge>
                {r.progress === 100 && <CheckCircle2 className="h-4 w-4 text-success" />}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">{r.months}</div>
              <div className="mt-1 text-sm font-medium">{r.title}</div>
              <Progress value={r.progress} className="mt-3" />
              <div className="mt-1 text-xs text-muted-foreground">{r.progress}% complete</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}