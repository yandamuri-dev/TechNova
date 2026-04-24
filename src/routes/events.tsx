import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Clock, Users, CalendarPlus, PlayCircle, Radio, CheckCircle2, X, Maximize2, ExternalLink } from "lucide-react";
import { events, pastEvents } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events & Webinars — TechNova" }] }),
  component: EventsPage,
});

const recordingVideos: Record<string, string> = {
  "Multi-Cloud Strategy Forum":  "https://www.w3schools.com/html/mov_bbb.mp4",
  "Partner Onboarding Bootcamp": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "FinOps Deep Dive":            "https://www.w3schools.com/html/movie.mp4",
};

type RSVPState = "none" | "confirmed";
type WatchingEvent = { title: string; date: string; duration: string } | null;
type JoiningEvent  = { id: number; title: string; description: string; time: string; attendees: number } | null;

function EventsPage() {
  const [rsvpState, setRsvpState]         = useState<Record<number, RSVPState>>({});
  const [calAdded, setCalAdded]           = useState<Set<number>>(new Set());
  const [watchingEvent, setWatchingEvent] = useState<WatchingEvent>(null);
  const [joiningEvent, setJoiningEvent]   = useState<JoiningEvent>(null);
  const [toast, setToast]                 = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleRSVP = (id: number, title: string) => {
    const current = rsvpState[id] ?? "none";
    if (current === "none") {
      setRsvpState((p) => ({ ...p, [id]: "confirmed" }));
      showToast(`✅ You're registered for "${title}"`);
    } else {
      setRsvpState((p) => ({ ...p, [id]: "none" }));
      showToast(`❌ RSVP cancelled for "${title}"`);
    }
  };

  const handleCalendar = (id: number, title: string) => {
    setCalAdded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    showToast(calAdded.has(id) ? `Removed "${title}" from calendar` : `📅 "${title}" added to your calendar`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <PageHeader title="Events & Webinars" description="Live sessions, summits, and on-demand recordings." />

      {/* ── UPCOMING ── */}
      <section>
        <h2 className="mb-2 text-sm font-semibold text-gray-700">Upcoming</h2>
        <Card className="divide-y divide-gray-100 p-0">
          {events.map((e) => {
            const rsvped    = rsvpState[e.id] === "confirmed";
            const inCal     = calAdded.has(e.id);
            const dateParts = e.date === "Today" ? ["TODAY", ""] : e.date.split(" ");

            return (
              <div key={e.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition">
                <div className="flex-shrink-0 w-14 text-center">
                  <div className="text-xs font-semibold text-blue-600 uppercase">{dateParts[0]}</div>
                  <div className="text-xl font-bold text-gray-900 leading-none">
                    {dateParts[1]?.replace(",", "")}
                  </div>
                </div>

                <div className="w-px h-10 bg-gray-200 flex-shrink-0" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-gray-900 truncate">{e.title}</span>
                    {e.live && (
                      <Badge className="bg-red-500 text-white text-xs gap-1 py-0 px-2 flex-shrink-0 animate-pulse">
                        <Radio className="h-2.5 w-2.5" /> Live
                      </Badge>
                    )}
                    {rsvped && !e.live && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                        <CheckCircle2 className="h-3 w-3" /> Registered
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{e.description}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{e.time}</span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {(e.attendees + (rsvped ? 1 : 0)).toLocaleString()} attending
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {e.live ? (
                    <Button
                      size="sm"
                      className="h-8 px-4 text-xs bg-red-500 hover:bg-red-600 text-white gap-1.5"
                      onClick={() => setJoiningEvent(e)}
                    >
                      <Radio className="h-3 w-3" /> Join now
                    </Button>
                  ) : (
                    <button
                      onClick={() => handleRSVP(e.id, e.title)}
                      className={`h-8 px-4 text-xs font-medium rounded-md border transition-all ${
                        rsvped
                          ? "border-green-300 bg-green-50 text-green-700 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                          : "bg-primary text-primary-foreground hover:bg-primary/90 border-primary"
                      }`}
                    >
                      {rsvped ? "✓ Registered" : "RSVP"}
                    </button>
                  )}
                  <button
                    onClick={() => handleCalendar(e.id, e.title)}
                    title={inCal ? "Remove from calendar" : "Add to calendar"}
                    className={`h-8 w-8 flex items-center justify-center rounded-md border transition-all ${
                      inCal
                        ? "border-blue-300 bg-blue-50 text-blue-600"
                        : "border-gray-200 text-gray-400 hover:border-blue-300 hover:text-blue-600"
                    }`}
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </Card>
      </section>

      {/* ── PAST RECORDINGS ── */}
      <section>
        <h2 className="mb-2 text-sm font-semibold text-gray-700">Past event recordings</h2>
        <Card className="divide-y divide-gray-100 p-0">
          {pastEvents.map((p) => (
            <div key={p.title} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <PlayCircle className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">{p.title}</div>
                <div className="text-xs text-muted-foreground">{p.date} · {p.duration}</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-7 px-3 text-xs flex-shrink-0 gap-1.5 border-blue-200 text-blue-600 hover:bg-blue-50"
                onClick={() => setWatchingEvent(p)}
              >
                <PlayCircle className="h-3.5 w-3.5" /> Watch
              </Button>
            </div>
          ))}
        </Card>
      </section>

      {/* ── Watch Recording Modal ── */}
      <Dialog open={!!watchingEvent} onOpenChange={() => setWatchingEvent(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-black border-0">
          {watchingEvent && (
            <>
              <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{watchingEvent.title}</p>
                  <p className="text-xs text-gray-400">{watchingEvent.date} · {watchingEvent.duration} recording</p>
                </div>
                <button
                  onClick={() => setWatchingEvent(null)}
                  className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <video
                key={recordingVideos[watchingEvent.title]}
                className="w-full bg-black"
                controls
                autoPlay
                style={{ maxHeight: "420px" }}
              >
                <source src={recordingVideos[watchingEvent.title]} type="video/mp4" />
              </video>

              <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
                <span className="text-xs text-gray-400">On-demand recording · {watchingEvent.duration}</span>
                <button
                  onClick={() => window.open(recordingVideos[watchingEvent.title], "_blank")}
                  className="flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Open full
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Join Live Modal ── */}
      <Dialog open={!!joiningEvent} onOpenChange={() => setJoiningEvent(null)}>
        <DialogContent className="max-w-md p-0 overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-red-400 to-red-600" />
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100">
                <Radio className="h-5 w-5 text-red-500 animate-pulse" />
              </div>
              <div>
                <p className="font-bold text-foreground">{joiningEvent?.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {joiningEvent?.time} · {joiningEvent?.attendees.toLocaleString()} attending
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{joiningEvent?.description}</p>

            <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-center gap-3">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse shrink-0" />
              <p className="text-xs text-red-700 font-medium">This session is live right now. Click below to join.</p>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                className="w-full gap-2 bg-red-500 hover:bg-red-600"
                onClick={() => { showToast("🔴 Joining live session…"); setJoiningEvent(null); }}
              >
                <ExternalLink className="h-4 w-4" /> Join Live Session
              </Button>
              <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => setJoiningEvent(null)}>
                Maybe later
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Toast ── */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-xl bg-gray-900 px-5 py-3 text-sm text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}