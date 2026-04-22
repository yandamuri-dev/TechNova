import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { TrendingUp, Users, Activity, Trophy, Target, DollarSign } from "lucide-react";
import { revenueData, dealPipeline, leaderboard } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/partner-dashboard")({
  head: () => ({ meta: [{ title: "Partner Dashboard — TechNova" }] }),
  component: PartnerDashboardPage,
});

const kpis = [
  { label: "Revenue (YTD)", value: "$1.34M", trend: "+12%", icon: DollarSign },
  { label: "Active Users", value: "8,420", trend: "+8%", icon: Users },
  { label: "Engagement Rate", value: "47%", trend: "+3pp", icon: Activity },
];

const certProgress = [
  { name: "Foundation", pct: 100 },
  { name: "Professional", pct: 100 },
  { name: "Expert", pct: 64 },
  { name: "Master Partner", pct: 22 },
];

const milestones = [
  { label: "First $50K closed", bonus: "+$1,500", done: true },
  { label: "10 certified team members", bonus: "+$3,000", done: true },
  { label: "Hit annual quota 100%", bonus: "+$8,000", done: false },
  { label: "Top-5 leaderboard finish", bonus: "+$5,000", done: false },
];

function PartnerDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <PageHeader title="Partner Dashboard" description="Track revenue, pipeline, incentives, and leaderboard." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label} className="p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{k.label}</div>
                <Icon className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-2 text-2xl font-bold">{k.value}</div>
              <div className="mt-1 flex items-center gap-1 text-xs text-success"><TrendingUp className="h-3 w-3" />{k.trend} vs last period</div>
            </Card>
          );
        })}
      </div>

      <Card className="p-5">
        <h2 className="mb-4 text-base font-semibold">Revenue vs target</h2>
        <div className="h-72 w-full">
          <ResponsiveContainer>
            <ComposedChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 250)" />
              <XAxis dataKey="month" stroke="oklch(0.5 0.02 250)" fontSize={12} />
              <YAxis stroke="oklch(0.5 0.02 250)" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.92 0.01 250)" }} />
              <Legend />
              <Bar dataKey="revenue" fill="oklch(0.42 0.14 257)" radius={[4, 4, 0, 0]} name="Revenue ($K)" />
              <Line type="monotone" dataKey="target" stroke="oklch(0.6 0.13 235)" strokeWidth={2} name="Target ($K)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-4 text-base font-semibold">Deal pipeline</h2>
          <div className="space-y-3">
            {dealPipeline.map((s, i) => (
              <div key={s.stage} className="flex items-center gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">{i + 1}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{s.stage}</span>
                    <span className="text-muted-foreground">{s.count} deals • {s.value}</span>
                  </div>
                  <Progress value={(s.count / 24) * 100} className="mt-1" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold"><Target className="h-4 w-4 text-accent" />Incentive earnings</h2>
          <div className="text-3xl font-bold text-primary">$24,580</div>
          <p className="text-xs text-muted-foreground">Earned year-to-date</p>
          <Progress value={62} className="my-4" />
          <p className="text-xs text-muted-foreground">62% to annual maximum of $40,000</p>
        </Card>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="border-b border-border p-5"><h2 className="flex items-center gap-2 text-base font-semibold"><Trophy className="h-4 w-4 text-accent" />Partner leaderboard</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-left text-xs font-semibold uppercase text-muted-foreground">
              <tr><th className="px-5 py-3">Rank</th><th className="px-5 py-3">Partner</th><th className="px-5 py-3">Revenue</th><th className="px-5 py-3">Closed deals</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leaderboard.map((row) => (
                <tr key={row.name}>
                  <td className="px-5 py-3"><Badge variant="secondary">#{row.rank}</Badge></td>
                  <td className="px-5 py-3 font-medium">{row.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{row.revenue}</td>
                  <td className="px-5 py-3 text-muted-foreground">{row.deals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 text-base font-semibold">Certification completion</h2>
          <div className="space-y-3">
            {certProgress.map((c) => (
              <div key={c.name}>
                <div className="mb-1 flex justify-between text-sm"><span>{c.name}</span><span className="font-medium">{c.pct}%</span></div>
                <Progress value={c.pct} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-base font-semibold">Milestone bonuses</h2>
          <div className="space-y-3">
            {milestones.map((m) => (
              <div key={m.label} className="flex items-center justify-between rounded-md border border-border p-3">
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${m.done ? "bg-success" : "bg-muted"}`} />
                  <span className={`text-sm ${m.done ? "" : "text-muted-foreground"}`}>{m.label}</span>
                </div>
                <Badge variant={m.done ? "default" : "secondary"}>{m.bonus}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}