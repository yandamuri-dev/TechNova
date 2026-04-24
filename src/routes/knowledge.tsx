import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Download, Mic, Play, FileText, X, Maximize2 } from "lucide-react";
import { courses } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";

export const Route = createFileRoute("/knowledge")({
  head: () => ({ meta: [{ title: "Knowledge Hub — TechNova" }] }),
  component: KnowledgePage,
});

const categories = ["All", "Architecture", "DevOps", "Security", "Finance", "AI/ML", "Sales"];

const courseVideos: Record<number, { mp4: string; logo: string; logoLabel: string }> = {
  1: {
    mp4: "https://www.w3schools.com/html/mov_bbb.mp4",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    logoLabel: "AWS",
  },
  2: {
    mp4: "https://www.w3schools.com/html/movie.mp4",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg",
    logoLabel: "CNCF",
  },
  3: {
    mp4: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg",
    logoLabel: "Azure",
  },
  4: {
    mp4: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    logoLabel: "FinOps",
  },
  5: {
    mp4: "https://www.w3schools.com/html/mov_bbb.mp4",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
    logoLabel: "OpenAI",
  },
  6: {
    mp4: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg",
    logoLabel: "TechNova",
  },
};

const courseThumbs: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&q=80",
  2: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&q=80",
  3: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
  4: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
  5: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  6: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
};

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

type Course = typeof courses[0];

function KnowledgePage() {
  const [cat, setCat] = useState("All");
  const [playingCourse, setPlayingCourse] = useState<Course | null>(null);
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

        {/* ── COURSES ── */}
        <TabsContent value="courses">
          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Button key={c} variant={cat === c ? "default" : "outline"} size="sm" onClick={() => setCat(c)}>
                {c}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => {
              const vid   = courseVideos[c.id];
              const thumb = courseThumbs[c.id];
              return (
                <Card
                  key={c.id}
                  className="overflow-hidden p-0 transition-all hover:shadow-lg group cursor-pointer"
                  onClick={() => setPlayingCourse(c)}
                >
                  {/* Thumbnail */}
                  <div className="relative h-44 overflow-hidden bg-gray-900">
                    <img
                      src={thumb}
                      alt={c.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg group-hover:scale-110 transition-transform duration-200">
                        <Play className="h-6 w-6 text-gray-900 ml-1" fill="currentColor" />
                      </div>
                    </div>

                    {/* Level badge */}
                    <Badge className="absolute right-3 top-3 bg-black/60 text-white border-0 backdrop-blur-sm text-[11px]">
                      {c.level}
                    </Badge>

                    {/* Provider logo */}
                    {vid && (
                      <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-sm px-2.5 py-1.5">
                        <img
                          src={vid.logo}
                          alt={vid.logoLabel}
                          className="h-4 w-4 object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                        <span className="text-[11px] font-semibold text-white">{vid.logoLabel}</span>
                      </div>
                    )}
                  </div>

                  {/* Card body */}
                  <div className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">{c.category}</Badge>
                    <h3 className="text-sm font-semibold leading-snug">{c.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{c.duration} • Self-paced</p>
                    {c.progress > 0 ? (
                      <div className="mt-3 space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold text-primary">{c.progress}%</span>
                        </div>
                        <Progress value={c.progress} className="h-1.5" />
                      </div>
                    ) : (
                      <Button size="sm" className="mt-3 w-full gap-1.5">
                        <Play className="h-3.5 w-3.5" fill="currentColor" /> Start Course
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* ── RESOURCES ── */}
        <TabsContent value="resources">
          <Card className="divide-y divide-border p-0">
            {resources.map((r) => (
              <div key={r.name} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.size}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-1.5 h-4 w-4" />Download
                </Button>
              </div>
            ))}
          </Card>
        </TabsContent>

        {/* ── AMA ── */}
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
                <Button className="mt-4 w-full" variant={a.live ? "default" : "outline"}>
                  {a.live ? "Join live" : "RSVP"}
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* ── Video Player Modal ── */}
      <Dialog open={!!playingCourse} onOpenChange={() => setPlayingCourse(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-black border-0">
          {playingCourse && (() => {
            const vid = courseVideos[playingCourse.id];
            return (
              <>
                {/* Top bar */}
                <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {vid && (
                      <div className="flex items-center gap-2 rounded-full bg-white/10 px-2.5 py-1">
                        <img
                          src={vid.logo}
                          alt={vid.logoLabel}
                          className="h-4 w-4 object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                        <span className="text-xs font-semibold text-white">{vid.logoLabel}</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{playingCourse.title}</p>
                      <p className="text-xs text-gray-400">
                        {playingCourse.duration} • {playingCourse.category} • {playingCourse.level}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setPlayingCourse(null)}
                    className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Native HTML5 video */}
                <video
                  key={vid?.mp4}
                  className="w-full bg-black"
                  controls
                  autoPlay
                  style={{ maxHeight: "420px" }}
                >
                  <source src={vid?.mp4} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Bottom bar */}
                <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
                  <span className="text-xs text-gray-400">{playingCourse.category} · {playingCourse.level}</span>
                  <div className="flex items-center gap-3">
                    {playingCourse.progress > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Progress</span>
                        <div className="w-20 h-1.5 rounded-full bg-gray-700">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${playingCourse.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-white font-medium">{playingCourse.progress}%</span>
                      </div>
                    )}
                    <button
                      onClick={() => window.open(vid?.mp4, "_blank")}
                      className="flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> Open full
                    </button>
                  </div>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}