import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Paperclip, Send, Search, Users, Phone, Video } from "lucide-react";
import { conversations, sampleMessages } from "@/lib/mock-data";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/messages")({
  head: () => ({ meta: [{ title: "Messages — TechNova" }] }),
  component: MessagesPage,
});

function MessagesPage() {
  const [active, setActive] = useState(conversations[0].id);
  const current = conversations.find((c) => c.id === active)!;

  return (
    <div className="h-[calc(100vh-4rem)] p-4 sm:p-6">
      <Card className="grid h-full grid-cols-1 overflow-hidden p-0 md:grid-cols-[320px_1fr]">
        {/* Conversation list */}
        <aside className="flex flex-col border-r border-border bg-card">
          <div className="border-b border-border p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search messages…" className="pl-9 bg-secondary border-0" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "flex w-full items-start gap-3 border-b border-border px-3 py-3 text-left transition-colors hover:bg-secondary/60",
                  active === c.id && "bg-secondary",
                )}
              >
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-primary-foreground">{c.avatar}</div>
                  {c.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-card" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="truncate text-sm font-medium flex items-center gap-1">
                      {c.group && <Users className="h-3 w-3 text-muted-foreground" />}
                      {c.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{c.time}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs text-muted-foreground">{c.last}</p>
                    {c.unread > 0 && <Badge className="h-5 min-w-5 rounded-full bg-destructive px-1.5 text-[10px]">{c.unread}</Badge>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Chat panel */}
        <section className="flex min-w-0 flex-col">
          <div className="flex items-center gap-3 border-b border-border p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-primary-foreground">{current.avatar}</div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{current.name}</div>
              <div className="text-xs text-muted-foreground">{current.online ? "Online" : "Last active recently"}</div>
            </div>
            <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Video className="h-4 w-4" /></Button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-secondary/30 p-4">
            {sampleMessages.map((m) => (
              <div key={m.id} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
                <div className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-sm",
                  m.from === "me" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card text-foreground rounded-bl-sm",
                )}>
                  <p>{m.text}</p>
                  <div className={cn("mt-1 text-[10px]", m.from === "me" ? "text-primary-foreground/70" : "text-muted-foreground")}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-border p-3">
            <Button variant="ghost" size="icon"><Paperclip className="h-4 w-4" /></Button>
            <Input placeholder="Write a message…" className="flex-1" />
            <Button size="icon"><Send className="h-4 w-4" /></Button>
          </div>
        </section>
      </Card>
    </div>
  );
}