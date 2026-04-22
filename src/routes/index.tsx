import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Image as ImageIcon, Video, FileText, ThumbsUp, MessageCircle, Share2,
  TrendingUp, Calendar, UserPlus, MoreHorizontal, BadgeCheck,
} from "lucide-react";
import {
  feedPosts, suggestedConnections, upcomingEvents, trendingGroups, currentUser,
} from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Feed — TechNova" },
      { name: "description", content: "Your professional activity feed on TechNova." },
    ],
  }),
  component: HomeFeed,
});

function Avatar({ initials, className = "" }: { initials: string; className?: string }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground font-semibold ${className}`}>
      {initials}
    </div>
  );
}

function HomeFeed() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        {/* Composer */}
        <Card className="p-4">
          <div className="flex gap-3">
            <Avatar initials={currentUser.avatar} className="h-11 w-11" />
            <Textarea placeholder="Share an update, insight, or question with the community…" className="flex-1 resize-none border-input bg-secondary" rows={2} />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-1">
              <Button variant="ghost" size="sm"><ImageIcon className="mr-1.5 h-4 w-4 text-accent" />Photo</Button>
              <Button variant="ghost" size="sm"><Video className="mr-1.5 h-4 w-4 text-success" />Video</Button>
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex"><FileText className="mr-1.5 h-4 w-4 text-warning" />Document</Button>
            </div>
            <Button size="sm">Post</Button>
          </div>
        </Card>

        {feedPosts.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="flex items-start gap-3">
              <Avatar initials={p.avatar} className="h-12 w-12" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-foreground">{p.author}</span>
                  <BadgeCheck className="h-4 w-4 text-accent" />
                </div>
                <div className="text-xs text-muted-foreground">{p.title}</div>
                <div className="text-xs text-muted-foreground">{p.time} • {p.tag}</div>
              </div>
              <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground">{p.content}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{p.likes} likes</span>
              <span>{p.comments} comments • {p.shares} shares</span>
            </div>
            <Separator className="my-3" />
            <div className="grid grid-cols-3 gap-1">
              <Button variant="ghost" size="sm"><ThumbsUp className="mr-1.5 h-4 w-4" />Like</Button>
              <Button variant="ghost" size="sm"><MessageCircle className="mr-1.5 h-4 w-4" />Comment</Button>
              <Button variant="ghost" size="sm"><Share2 className="mr-1.5 h-4 w-4" />Share</Button>
            </div>
          </Card>
        ))}
      </div>

      <aside className="space-y-4">
        <Card className="p-4">
          <h3 className="mb-3 text-sm font-semibold flex items-center gap-2"><UserPlus className="h-4 w-4 text-accent" /> Suggested connections</h3>
          <div className="space-y-3">
            {suggestedConnections.map((c) => (
              <div key={c.name} className="flex items-center gap-3">
                <Avatar initials={c.avatar} className="h-10 w-10 text-xs" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{c.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{c.title}</div>
                  <div className="text-xs text-muted-foreground">{c.mutual} mutual</div>
                </div>
                <Button size="sm" variant="outline">Connect</Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="mb-3 text-sm font-semibold flex items-center gap-2"><Calendar className="h-4 w-4 text-accent" /> Upcoming events</h3>
          <div className="space-y-3">
            {upcomingEvents.map((e) => (
              <div key={e.title} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary">
                  {e.date.split(" ")[0]}<span className="text-[10px]">{e.date.split(" ")[1]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{e.title}</div>
                  <div className="text-xs text-muted-foreground">{e.attendees.toLocaleString()} attending</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="mb-3 text-sm font-semibold flex items-center gap-2"><TrendingUp className="h-4 w-4 text-accent" /> Trending groups</h3>
          <div className="space-y-2">
            {trendingGroups.map((g) => (
              <div key={g.name} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{g.name}</div>
                  <div className="text-xs text-muted-foreground">{g.members} members</div>
                </div>
                <Badge variant="secondary">Join</Badge>
              </div>
            ))}
          </div>
        </Card>
      </aside>
    </div>
  );
}
