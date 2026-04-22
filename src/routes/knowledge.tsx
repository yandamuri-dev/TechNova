import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Mic, PlayCircle, FileText } from "lucide-react";
import { courses } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";

export const Route = createFileRoute("/knowledge")({
  head: () => ({ meta: [{ title: "Knowledge Hub — TechNova" }] }),
  component: KnowledgePage,
});

const categories = ["All", "Architecture", "DevOps", "Security", "Finance", "AI/ML", "Sales"];
const resources = [
  { name: "Multi-region Reference Architecture (PDF)", size: "4.2 MB" },
  { name: "Zero Trust Implementation Playbook", size: "2.8 MB" },
  { name: "FinOps Calculator Template (XLSX)", size: "612 KB" },
  { name: "Partner Sales Pitch Deck", size: "8.1 MB" },
];
const amaSessions = [
  { host: "Dr. Lin Wei", title: "AI in Enterprise: From Pilot to Production", date: "May 12", live: true },
  { host: "Sara Chen", title: "Building Resilient Partnerships", date: "May 19", live: false },
  { host: "Marcus Lee", title: "Master Partner Track — Field Notes", date: "May 26", live: false },
];

function KnowledgePage() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? courses : courses.filter((c) => c.category === cat);

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6">
      <PageHeader title="Knowledge Hub" description="Courses, resources, and live AMA sessions." />
      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="ama">AMA Sessions</TabsTrigger>
        </TabsList>

        <TabsContent value="courses">
          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Button key={c} variant={cat === c ? "default" : "outline"} size="sm" onClick={() => setCat(c)}>{c}</Button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <Card key={c.id} className="overflow-hidden p-0 transition-shadow hover:shadow-md">
                <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-primary to-accent">
                  <PlayCircle className="h-10 w-10 text-primary-foreground/90" />
                  <Badge className="absolute right-3 top-3 bg-card text-foreground">{c.level}</Badge>
                </div>
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2">{c.category}</Badge>
                  <h3 className="text-sm font-semibold">{c.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.duration} • Self-paced</p>
                  {c.progress > 0 ? (
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-xs"><span>Progress</span><span className="font-medium">{c.progress}%</span></div>
                      <Progress value={c.progress} />
                    </div>
                  ) : (
                    <Button size="sm" className="mt-3 w-full">Enroll</Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resources">
          <Card className="divide-y divide-border p-0">
            {resources.map((r) => (
              <div key={r.name} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-primary"><FileText className="h-5 w-5" /></div>
                  <div>
                    <div className="text-sm font-medium">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.size}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm"><Download className="mr-1.5 h-4 w-4" />Download</Button>
              </div>
            ))}
          </Card>
        </TabsContent>

        <TabsContent value="ama">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amaSessions.map((a) => (
              <Card key={a.title} className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Mic className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">AMA Session</span>
                  {a.live && <Badge className="bg-destructive">Live soon</Badge>}
                </div>
                <h3 className="text-base font-semibold">{a.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">Hosted by {a.host} • {a.date}</p>
                <Button className="mt-4 w-full" variant={a.live ? "default" : "outline"}>{a.live ? "Join live" : "RSVP"}</Button>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}