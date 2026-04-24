
import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Image as ImageIcon, Video, FileText, ThumbsUp, MessageCircle, Share2,
  TrendingUp, Calendar, UserPlus, MoreHorizontal, BadgeCheck, Repeat2, Clock,
} from "lucide-react";
import { upcomingEvents, trendingGroups, currentUser } from "@/lib/mock-data";
import { useGroups } from "@/lib/groups-context";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Feed — TechNova" },
      { name: "description", content: "Your professional activity feed on TechNova." },
    ],
  }),
  component: HomeFeed,
});

const initialPosts = [
  {
    id: 1,
    author: "Aryan Mehta",
    avatarUrl: "https://i.pravatar.cc/150?img=11",
    title: "AI Infrastructure Lead, DeepScale",
    time: "1h",
    content:
      "🤖 Just deployed a multi-agent orchestration pipeline using LangGraph + GPT-4o. Each agent handles a distinct task — research, reasoning, validation, and output formatting — and they communicate via a shared memory store. The speed improvement over a single monolithic prompt is wild. Happy to open-source the template if there's interest.",
    postImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    likes: 843,
    comments: 97,
    shares: 134,
    reposts: 72,
    tag: "AI Agents",
  },
  {
    id: 2,
    author: "TechNova AI Lab",
    avatarUrl: null,
    avatarInitials: "TN",
    title: "Official · TechNova",
    time: "3h",
    content:
      "🚀 Announcing TechNova AgentKit v2.0 — now with native tool-calling, persistent memory, and multi-agent routing built in. Build production-ready AI agents in under 100 lines of code. Docs and quickstart live now. #AIAgents #TechNova",
    postImage: "https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=800&q=80",
    likes: 1420,
    comments: 188,
    shares: 310,
    reposts: 245,
    tag: "Announcement",
  },
  {
    id: 3,
    author: "Lena Fischer",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    title: "Senior ML Engineer, NeuralBridge",
    time: "5h",
    content:
      "Hot take: the biggest bottleneck in agentic AI systems isn't the model — it's the tool layer. Most agents fail not because of reasoning, but because they call the wrong tool with malformed input. We need better tool schemas, stricter type contracts, and smarter fallback logic. This is the real engineering challenge of 2025.",
    postImage: null,
    likes: 562,
    comments: 74,
    shares: 48,
    reposts: 39,
    tag: "AI Engineering",
  },
  {
    id: 4,
    author: "Rohan Verma",
    avatarUrl: "https://i.pravatar.cc/150?img=14",
    title: "Founder & CTO, AgentStack",
    time: "8h",
    content:
      "We ran 10,000 agentic task completions last week across our platform. Here's what we learned:\n\n▸ RAG-backed agents outperform base LLMs by 38% on domain tasks\n▸ Tool call failure rate drops 60% with structured output schemas\n▸ Memory summarization every 5 turns cuts latency by half\n\nThe architecture choices matter way more than model size.",
    postImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    likes: 1187,
    comments: 143,
    shares: 201,
    reposts: 118,
    tag: "AI Agents",
  },
  {
    id: 5,
    author: "Priya Sharma",
    avatarUrl: "https://i.pravatar.cc/150?img=47",
    title: "Director of Engineering, Vertex Labs",
    time: "12h",
    content:
      "Just open-sourced our internal eval framework for LLM agents 🎉 It benchmarks tool-use accuracy, hallucination rates, and task completion across 15 agent architectures. Built with Python + Pydantic. If you're building production agents and not running structured evals, you're flying blind. Link in comments.",
    postImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    likes: 978,
    comments: 121,
    shares: 89,
    reposts: 66,
    tag: "Open Source",
  },
  {
    id: 6,
    author: "Sara Chen",
    avatarUrl: "https://i.pravatar.cc/150?img=25",
    title: "VP AI Partnerships, Helix",
    time: "1d",
    content:
      "The shift from AI assistants → AI agents → AI teammates is happening faster than anyone predicted. We're already seeing enterprise teams delegate full workflows — customer triage, competitor research, code review — to agent pipelines with zero human-in-the-loop. The next 18 months will redefine what 'knowledge work' means.",
    postImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    likes: 2341,
    comments: 267,
    shares: 389,
    reposts: 412,
    tag: "Future of Work",
  },
  {
    id: 7,
    author: "Marcus Lee",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    title: "Principal Consultant, Northwind",
    time: "1d",
    content:
      "Just passed the TechNova Certified AI Agent Architect exam 🏆 The hardest part? The multi-agent orchestration design section. You have to architect a system where 5 specialized agents collaborate with shared context, handle conflict resolution, and gracefully degrade when one agent fails. Highly recommend the prep course.",
    postImage: null,
    likes: 634,
    comments: 58,
    shares: 29,
    reposts: 21,
    tag: "Certification",
  },
  {
    id: 8,
    author: "Elena Rossi",
    avatarUrl: "https://i.pravatar.cc/150?img=45",
    title: "Cloud AI Security Lead, SecureNet",
    time: "2d",
    content:
      "Nobody talks enough about AI agent security. An autonomous agent with web browsing + code execution + email access is a massive attack surface. Prompt injection, tool misuse, and data exfiltration are real threats. Our team just published a threat model for agentic systems — link below. Please read before you ship.",
    postImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    likes: 1056,
    comments: 139,
    shares: 178,
    reposts: 93,
    tag: "AI Security",
  },
];

const enrichedConnections = [
  { name: "Aryan Mehta",  title: "AI Infrastructure Lead, DeepScale", mutual: 14, avatarUrl: "https://i.pravatar.cc/150?img=11" },
  { name: "Lena Fischer", title: "Senior ML Engineer, NeuralBridge",  mutual: 9,  avatarUrl: "https://i.pravatar.cc/150?img=32" },
  { name: "Rohan Verma",  title: "Founder & CTO, AgentStack",         mutual: 21, avatarUrl: "https://i.pravatar.cc/150?img=14" },
];

type PostState = {
  liked: boolean;
  reposted: boolean;
  shared: boolean;
  commented: boolean;
  likes: number;
  reposts: number;
  comments: number;
  shares: number;
  showComments: boolean;
  commentText: string;
  commentList: { author: string; avatarUrl: string | null; text: string }[];
};

function Avatar({
  url,
  initials,
  className = "",
}: {
  url?: string | null;
  initials?: string;
  className?: string;
}) {
  if (url) {
    return (
      <img
        src={url}
        alt={initials ?? "avatar"}
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground font-semibold ${className}`}>
      {initials}
    </div>
  );
}

function HomeFeed() {
  const [postText, setPostText] = useState("");
  const [pendingConnections, setPendingConnections] = useState<Set<string>>(new Set());
  const { toggleGroup, isJoined } = useGroups();

  // Composer file attachment state
  const [attachedPhoto, setAttachedPhoto] = useState<{ name: string; url: string } | null>(null);
  const [attachedVideo, setAttachedVideo] = useState<{ name: string; url: string } | null>(null);
  const [attachedDoc,   setAttachedDoc]   = useState<{ name: string } | null>(null);

  const toggleConnect = (name: string) => {
    setPendingConnections((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };
  const [postStates, setPostStates] = useState<Record<number, PostState>>(() =>
    Object.fromEntries(
      initialPosts.map((p) => [
        p.id,
        {
          liked: false,
          reposted: false,
          shared: false,
          commented: false,
          likes: p.likes,
          reposts: p.reposts,
          comments: p.comments,
          shares: p.shares,
          showComments: false,
          commentText: "",
          commentList: [],
        },
      ])
    )
  );

  const updatePost = (id: number, patch: Partial<PostState>) =>
    setPostStates((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));

  const toggleLike = (id: number) => {
    const s = postStates[id];
    updatePost(id, { liked: !s.liked, likes: s.liked ? s.likes - 1 : s.likes + 1 });
  };

  const toggleRepost = (id: number) => {
    const s = postStates[id];
    updatePost(id, { reposted: !s.reposted, reposts: s.reposted ? s.reposts - 1 : s.reposts + 1 });
  };

  const toggleShare = (id: number) => {
    const s = postStates[id];
    updatePost(id, { shared: !s.shared, shares: s.shared ? s.shares - 1 : s.shares + 1 });
  };

  const submitComment = (id: number) => {
    const s = postStates[id];
    if (!s.commentText.trim()) return;
    updatePost(id, {
      commentList: [
        ...s.commentList,
        { author: currentUser.name, avatarUrl: "https://i.pravatar.cc/150?img=68", text: s.commentText.trim() },
      ],
      comments: s.comments + 1,
      commentText: "",
    });
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">

        {/* Composer */}
        <Card className="p-4">
          <div className="flex gap-3">
            <Avatar url="https://i.pravatar.cc/150?img=68" initials={currentUser.avatar} className="h-10 w-10" />
            <Textarea
              placeholder="Share an AI insight, agent architecture, or tech update…"
              className="flex-1 resize-none border-input bg-secondary text-sm"
              rows={2}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
          </div>

          {/* Attachment previews */}
          {(attachedPhoto || attachedVideo || attachedDoc) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {attachedPhoto && (
                <div className="relative group rounded-xl overflow-hidden border border-border w-32 h-20">
                  <img src={attachedPhoto.url} alt="photo" className="w-full h-full object-cover" />
                  <button onClick={() => setAttachedPhoto(null)}
                    className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white text-[10px] opacity-0 group-hover:opacity-100 transition">✕</button>
                </div>
              )}
              {attachedVideo && (
                <div className="relative group rounded-xl overflow-hidden border border-border w-32 h-20 bg-black">
                  <video src={attachedVideo.url} className="w-full h-full object-cover opacity-70" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="h-7 w-7 rounded-full bg-white/80 flex items-center justify-center">
                      <Video className="h-3.5 w-3.5 text-gray-800" />
                    </div>
                  </div>
                  <button onClick={() => setAttachedVideo(null)}
                    className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white text-[10px] opacity-0 group-hover:opacity-100 transition">✕</button>
                </div>
              )}
              {attachedDoc && (
                <div className="flex items-center gap-2 rounded-xl border border-border bg-orange-50 px-3 py-2">
                  <FileText className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-xs text-orange-700 font-medium max-w-[120px] truncate">{attachedDoc.name}</span>
                  <button onClick={() => setAttachedDoc(null)}
                    className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-200 text-orange-700 text-[10px] hover:bg-orange-300 transition">✕</button>
                </div>
              )}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-0.5">
              <label className={`cursor-pointer flex items-center gap-1 h-7 px-2 text-xs rounded-md transition-colors ${attachedPhoto ? "text-accent font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                <input type="file" accept="image/*"
                  style={{ width: "1px", height: "1px", opacity: 0 }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setAttachedPhoto({ name: f.name, url: URL.createObjectURL(f) });
                  }} />
                <ImageIcon className="h-3.5 w-3.5 text-accent" /> Photo
                {attachedPhoto && <span className="ml-0.5 text-[10px] rounded-full bg-accent/20 px-1">1</span>}
              </label>

              <label className={`cursor-pointer flex items-center gap-1 h-7 px-2 text-xs rounded-md transition-colors ${attachedVideo ? "text-green-600 font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                <input type="file" accept="video/*"
                  style={{ width: "1px", height: "1px", opacity: 0 }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setAttachedVideo({ name: f.name, url: URL.createObjectURL(f) });
                  }} />
                <Video className="h-3.5 w-3.5 text-green-500" /> Video
                {attachedVideo && <span className="ml-0.5 text-[10px] rounded-full bg-green-100 px-1 text-green-700">1</span>}
              </label>

              <label className={`cursor-pointer hidden sm:flex items-center gap-1 h-7 px-2 text-xs rounded-md transition-colors ${attachedDoc ? "text-orange-500 font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt"
                  style={{ width: "1px", height: "1px", opacity: 0 }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setAttachedDoc({ name: f.name });
                  }} />
                <FileText className="h-3.5 w-3.5 text-orange-400" /> Document
                {attachedDoc && <span className="ml-0.5 text-[10px] rounded-full bg-orange-100 px-1 text-orange-600">1</span>}
              </label>
            </div>
            <Button size="sm" className="h-7 px-3 text-xs"
              disabled={!postText.trim() && !attachedPhoto && !attachedVideo && !attachedDoc}>
              Post
            </Button>
          </div>
        </Card>

        {/* Posts */}
        {initialPosts.map((p) => {
          const s = postStates[p.id];
          const initials = "avatarInitials" in p && p.avatarInitials
            ? p.avatarInitials
            : p.author.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase();
          return (
            <Card key={p.id} className="overflow-hidden p-0">
              <div className="p-4">
                {/* Header */}
                <div className="flex items-start gap-3">
                  <Avatar url={p.avatarUrl} initials={initials} className="h-10 w-10 text-sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-sm text-foreground">{p.author}</span>
                      <BadgeCheck className="h-3.5 w-3.5 text-accent shrink-0" />
                    </div>
                    <div className="text-xs text-muted-foreground leading-tight">{p.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {p.time} · <span className="text-accent font-medium">{p.tag}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>

                {/* Content */}
                <p className="mt-3 text-sm leading-relaxed text-foreground whitespace-pre-line">{p.content}</p>
              </div>

              {/* Post image */}
              {p.postImage && (
                <div className="w-full overflow-hidden border-y border-border">
                  <img
                    src={p.postImage}
                    alt="Post visual"
                    className="w-full object-cover max-h-72"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="px-4 pb-4">
                {/* Stats row */}
                <div className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
                  <button
                    onClick={() => toggleLike(p.id)}
                    className={`flex items-center gap-1 hover:text-foreground transition-colors ${s.liked ? "text-blue-500 font-medium" : ""}`}
                  >
                    <ThumbsUp className="h-3 w-3" />
                    {s.likes.toLocaleString()}
                  </button>
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => updatePost(p.id, { showComments: !s.showComments })} className="hover:text-foreground transition-colors">
                      {s.comments} comments
                    </button>
                    <span>{s.reposts} reposts</span>
                    <span>{s.shares} shares</span>
                  </div>
                </div>

                <Separator className="my-2" />

                {/* Action buttons */}
                <div className="flex items-center">
                  <Button
                    variant="ghost" size="sm"
                    onClick={() => toggleLike(p.id)}
                    className={`h-7 flex-1 px-1 text-xs gap-1 rounded-md transition-colors bg-transparent hover:bg-transparent ${s.liked ? "text-blue-500 font-semibold" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <ThumbsUp className={`h-3.5 w-3.5 ${s.liked ? "fill-blue-500" : ""}`} />
                    <span className="hidden sm:inline">Like</span>
                  </Button>

                  <Button
                    variant="ghost" size="sm"
                    onClick={() => updatePost(p.id, { showComments: !s.showComments, commented: true })}
                    className={`h-7 flex-1 px-1 text-xs gap-1 rounded-md transition-colors bg-transparent hover:bg-transparent ${s.showComments ? "text-blue-500 font-semibold" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <MessageCircle className={`h-3.5 w-3.5 ${s.showComments ? "fill-blue-500" : ""}`} />
                    <span className="hidden sm:inline">Comment</span>
                  </Button>

                  <Button
                    variant="ghost" size="sm"
                    onClick={() => toggleRepost(p.id)}
                    className={`h-7 flex-1 px-1 text-xs gap-1 rounded-md transition-colors bg-transparent hover:bg-transparent ${s.reposted ? "text-blue-500 font-semibold" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <Repeat2 className={`h-3.5 w-3.5 ${s.reposted ? "text-blue-500" : ""}`} />
                    <span className="hidden sm:inline">Repost</span>
                  </Button>

                  <Button
                    variant="ghost" size="sm"
                    onClick={() => toggleShare(p.id)}
                    className={`h-7 flex-1 px-1 text-xs gap-1 rounded-md transition-colors bg-transparent hover:bg-transparent ${s.shared ? "text-blue-500 font-semibold" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <Share2 className={`h-3.5 w-3.5 ${s.shared ? "text-blue-500" : ""}`} />
                    <span className="hidden sm:inline">Share</span>
                  </Button>
                </div>

                {/* Comments section */}
                {s.showComments && (
                  <div className="mt-3 space-y-2.5 border-t border-border pt-3">
                    {s.commentList.map((c, i) => (
                      <div key={i} className="flex gap-2">
                        <Avatar url={c.avatarUrl} initials="AM" className="h-7 w-7 text-xs shrink-0" />
                        <div className="rounded-xl bg-secondary px-3 py-1.5 text-xs flex-1">
                          <span className="font-semibold text-foreground">{c.author}</span>
                          <p className="text-muted-foreground mt-0.5">{c.text}</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex gap-2 items-center">
                      <Avatar url="https://i.pravatar.cc/150?img=68" initials={currentUser.avatar} className="h-7 w-7 text-xs shrink-0" />
                      <input
                        type="text"
                        placeholder="Write a comment…"
                        value={s.commentText}
                        onChange={(e) => updatePost(p.id, { commentText: e.target.value })}
                        onKeyDown={(e) => e.key === "Enter" && submitComment(p.id)}
                        className="flex-1 rounded-full border border-input bg-secondary px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
                      />
                      <Button
                        size="sm"
                        className="h-7 px-2.5 text-xs rounded-full"
                        disabled={!s.commentText.trim()}
                        onClick={() => submitComment(p.id)}
                      >
                        Post
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <Card className="p-4">
          <h3 className="mb-3 text-sm font-semibold flex items-center gap-2">
            <UserPlus className="h-4 w-4 text-accent" /> Suggested connections
          </h3>
          <div className="space-y-3">
            {enrichedConnections.map((c) => {
              const isPending = pendingConnections.has(c.name);
              return (
                <div key={c.name} className="flex items-center gap-3">
                  <Avatar url={c.avatarUrl} initials={c.name.split(" ").map((w) => w[0]).join("")} className="h-9 w-9 text-xs" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{c.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{c.title}</div>
                    <div className="text-xs text-muted-foreground">{c.mutual} mutual</div>
                  </div>
                  <button
                    onClick={() => toggleConnect(c.name)}
                    title={isPending ? "Click to withdraw request" : "Send connection request"}
                    className={`h-7 shrink-0 rounded-full border px-2.5 text-xs font-medium transition-all flex items-center gap-1 ${
                      isPending
                        ? "border-amber-300 bg-amber-50 text-amber-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                        : "border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    }`}
                  >
                    {isPending ? (
                      <>
                        <Clock className="h-3 w-3" />
                        <span className="group-hover:hidden">Pending</span>
                      </>
                    ) : "Connect"}
                  </button>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="mb-3 text-sm font-semibold flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" /> Upcoming events
          </h3>
          <div className="space-y-3">
            {upcomingEvents.map((e) => (
              <div key={e.title} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary leading-tight">
                  {e.date.split(" ")[0]}
                  <span className="text-[10px] font-normal">{e.date.split(" ")[1]}</span>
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
          <h3 className="mb-3 text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent" /> Trending groups
          </h3>
          <div className="space-y-2">
            {trendingGroups.map((g) => {
              const joined = isJoined(g.name);
              return (
                <div key={g.name} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{g.name}</div>
                    <div className="text-xs text-muted-foreground">{g.members} members</div>
                  </div>
                  <button
                    onClick={() => toggleGroup(g.name)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-all border ${
                      joined
                        ? "bg-green-50 text-green-700 border-green-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                        : "bg-secondary text-foreground border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    }`}
                  >
                    {joined ? "✓ Joined" : "Join"}
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      </aside>
    </div>
  );
}