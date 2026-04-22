import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Megaphone, Lock, Calendar as CalendarIcon, Mail, Ticket } from "lucide-react";
import { announcements, tickets, newsletters } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { useRole } from "@/lib/role-context";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/partner-comms")({
  head: () => ({ meta: [{ title: "Partner Communications — TechNova" }] }),
  component: PartnerCommsPage,
});

function PartnerCommsPage() {
  const { tier, role } = useRole();
  const isPlatinum = role === "Admin" || tier === "Platinum";

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <PageHeader title="Partner Communications" description="Stay in sync with announcements, support, and executive briefings." />

      <Tabs defaultValue="announcements">
        <TabsList>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="tickets">Support</TabsTrigger>
          <TabsTrigger value="newsletters">Newsletter</TabsTrigger>
          <TabsTrigger value="briefing">Executive briefing</TabsTrigger>
        </TabsList>

        <TabsContent value="announcements" className="space-y-3">
          {announcements.map((a) => (
            <Card key={a.title} className="p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary"><Megaphone className="h-5 w-5" /></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold">{a.title}</h3>
                    <span className="text-xs text-muted-foreground">{a.date}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="tickets">
          <Card className="overflow-hidden p-0">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h2 className="flex items-center gap-2 text-base font-semibold"><Ticket className="h-4 w-4" /> Support tickets</h2>
              <Button size="sm">New ticket</Button>
            </div>
            <div className="divide-y divide-border">
              {tickets.map((t) => (
                <div key={t.id} className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-[80px_1fr_120px_100px_60px] sm:items-center">
                  <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                  <span className="text-sm font-medium">{t.subject}</span>
                  <Badge variant={t.status === "Resolved" ? "secondary" : t.status === "In Progress" ? "default" : "outline"}>{t.status}</Badge>
                  <span className="text-xs text-muted-foreground">{t.priority}</span>
                  <span className="text-xs text-muted-foreground">{t.updated}</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="newsletters">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {newsletters.map((n) => (
              <Card key={n.title} className="p-5">
                <Mail className="h-5 w-5 text-accent" />
                <h3 className="mt-3 text-base font-semibold">{n.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{n.date}</p>
                <Button variant="outline" size="sm" className="mt-4 w-full">Read edition</Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="briefing">
          <Card className={cn("p-6", !isPlatinum && "opacity-90")}>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-400 to-indigo-600 text-white">
                {isPlatinum ? <CalendarIcon className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">Executive briefing scheduler</h2>
                  <Badge className="bg-gradient-to-r from-purple-400 to-indigo-600 text-white">Platinum only</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {isPlatinum
                    ? "Schedule a 1:1 with TechNova executives to align on roadmap, co-investment, and strategic accounts."
                    : "This benefit is available to Platinum partners. Upgrade your tier or switch the role to Platinum to preview."}
                </p>
                {isPlatinum ? (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {["May 6, 10:00 AM", "May 14, 2:00 PM", "May 22, 11:00 AM"].map((slot) => (
                      <Button key={slot} variant="outline" className="justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{slot}</Button>
                    ))}
                  </div>
                ) : (
                  <Button className="mt-5" disabled>Locked — upgrade to Platinum</Button>
                )}
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}