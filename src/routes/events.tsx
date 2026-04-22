import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, CalendarPlus, PlayCircle, Radio } from "lucide-react";
import { events, pastEvents } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events & Webinars — TechNova" }] }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <PageHeader title="Events & Webinars" description="Live sessions, summits, and on-demand recordings." />

      {/* ── UPCOMING — compact list ── */}
      <section>
        <h2 className="mb-2 text-sm font-semibold text-gray-700">Upcoming</h2>
        <Card className="divide-y divide-gray-100 p-0">
          {events.map((e) => (
            <div key={e.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition">
              {/* Date block */}
              <div className="flex-shrink-0 w-12 text-center">
                <div className="text-xs font-semibold text-blue-600 uppercase">
                  {e.date.split(" ")[0]}
                </div>
                <div className="text-xl font-bold text-gray-900 leading-none">
                  {e.date.split(" ")[1]?.replace(",", "")}
                </div>
              </div>

              {/* Divider */}
              <div className="w-px h-10 bg-gray-200 flex-shrink-0" />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 truncate">{e.title}</span>
                  {e.live && (
                    <Badge className="bg-red-500 text-white text-xs gap-1 py-0 px-2 flex-shrink-0">
                      <Radio className="h-2.5 w-2.5 animate-pulse" /> Live
                    </Badge>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">{e.description}</p>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{e.time}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" />{e.attendees.toLocaleString()} attending</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button size="sm" className="h-8 px-4 text-xs">
                  {e.live ? "Join now" : "RSVP"}
                </Button>
                <Button size="sm" variant="ghost" className="h-8 px-2 text-xs text-gray-500">
                  <CalendarPlus className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </Card>
      </section>

      {/* ── PAST RECORDINGS — compact list ── */}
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
              <Button variant="outline" size="sm" className="h-7 px-3 text-xs flex-shrink-0">Watch</Button>
            </div>
          ))}
        </Card>
      </section>
    </div>
  );
}
