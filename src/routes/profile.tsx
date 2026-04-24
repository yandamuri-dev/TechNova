import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  BadgeCheck, MapPin, Briefcase, Award, ThumbsUp, MessageCircle,
  Share2, GraduationCap, Camera, Star, TrendingUp, Users, BookOpen,
  ExternalLink, Edit2, CheckCircle2, Plus, X, Trash2,
} from "lucide-react";
import { useState, useRef, useCallback, useEffect } from "react";
import { useGroups } from "@/lib/groups-context";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — TechNova" }] }),
  component: ProfilePage,
});

// ─── types ───────────────────────────────────────────────────────────────────
type ProfileData = {
  name: string;
  title: string;
  location: string;
  bio: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  skills: string[];
  openToWork: boolean;
};

// ─── helpers ─────────────────────────────────────────────────────────────────
function calcCompletion(p: ProfileData): number {
  const checks = [
    !!p.name,
    !!p.title,
    !!p.location,
    !!p.bio,
    !!p.avatarUrl,
    !!p.coverUrl,
    p.skills.length > 0,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function completionHint(p: ProfileData): string {
  if (!p.bio) return "Add a bio to boost your visibility";
  if (!p.avatarUrl) return "Upload a profile photo";
  if (!p.coverUrl) return "Add a cover image";
  if (p.skills.length === 0) return "Add at least one skill";
  if (!p.location) return "Add your location";
  if (!p.title) return "Add your job title";
  return "Your profile is complete! 🎉";
}

const skills_default = [
  "Cloud Architecture", "Kubernetes", "Zero Trust", "FinOps",
  "Multi-region", "Terraform", "AWS", "Azure",
];

const experience = [
  { role: "Senior Cloud Architect", org: "Vertex Labs", type: "TechNova Platinum Partner", time: "2022 – Present", duration: "2 yrs", logo: "https://ui-avatars.com/api/?name=Vertex+Labs&background=1E4D9B&color=fff&size=48&bold=true&rounded=true" },
  { role: "Cloud Engineer", org: "Aurora Cloud", type: "Full-time", time: "2018 – 2022", duration: "4 yrs", logo: "https://ui-avatars.com/api/?name=Aurora+Cloud&background=2E86C1&color=fff&size=48&bold=true&rounded=true" },
  { role: "Software Engineer", org: "Northwind Systems", type: "Full-time", time: "2014 – 2018", duration: "4 yrs", logo: "https://ui-avatars.com/api/?name=Northwind&background=17A589&color=fff&size=48&bold=true&rounded=true" },
];

const education = [
  { degree: "M.S. Computer Science", school: "Stanford University", year: "2012 – 2014", logo: "https://ui-avatars.com/api/?name=Stanford&background=8C1515&color=fff&size=48&bold=true&rounded=true" },
  { degree: "B.Tech Computer Engineering", school: "IIT Bombay", year: "2008 – 2012", logo: "https://ui-avatars.com/api/?name=IIT&background=003366&color=fff&size=48&bold=true&rounded=true" },
];

const credentials = [
  { name: "Master Partner Architect", issuer: "TechNova", color: "bg-purple-100 text-purple-700 border-purple-300", icon: "🏆" },
  { name: "Expert Security Specialist", issuer: "TechNova", color: "bg-yellow-100 text-yellow-700 border-yellow-300", icon: "🥇" },
  { name: "AWS Solutions Architect Pro", issuer: "AWS", color: "bg-orange-100 text-orange-700 border-orange-300", icon: "☁️" },
  { name: "Certified Kubernetes Admin", issuer: "CNCF", color: "bg-blue-100 text-blue-700 border-blue-300", icon: "⚙️" },
];

const endorsements = [
  { name: "Priya Sharma", role: "Director of Engineering", skill: "Cloud Architecture", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "Marcus Lee", role: "Principal Consultant", skill: "Kubernetes", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Sara Chen", role: "Cloud Security Lead", skill: "Zero Trust", avatar: "https://i.pravatar.cc/150?img=25" },
  { name: "David Kumar", role: "Solutions Architect", skill: "FinOps", avatar: "https://i.pravatar.cc/150?img=33" },
];

const activityPosts = [
  { content: "Excited to share notes from this week's TechNova architecture review — focusing on event-driven patterns at scale.", likes: 142, comments: 24, shares: 8, time: "2h ago", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=300&fit=crop" },
  { content: "Just wrapped a deep-dive on multi-region failover patterns. Sharing the decision matrix we use internally.", likes: 89, comments: 16, shares: 5, time: "1d ago", image: null },
  { content: "Proud to announce I've earned the TechNova Master Partner Architect certification!", likes: 317, comments: 48, shares: 12, time: "3d ago", image: null },
];

const teamMembers = [
  { name: "Priya Sharma", role: "Director, Engineering", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "Marcus Lee", role: "Principal Consultant", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Elena Rossi", role: "Security Lead", avatar: "https://i.pravatar.cc/150?img=45" },
  { name: "James Okafor", role: "Principal Engineer", avatar: "https://i.pravatar.cc/150?img=14" },
];

// ─── storage helpers ──────────────────────────────────────────────────────────
const STORAGE_KEY = "technova_profile";

function loadProfile(): ProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as ProfileData;
  } catch {}
  return { name: "", title: "", location: "", bio: "", avatarUrl: null, coverUrl: null, skills: [], openToWork: false };
}

function saveToStorage(p: ProfileData) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch {}
}

// Convert file to base64 so it persists in localStorage across refreshes
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── main component ───────────────────────────────────────────────────────────
function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(loadProfile);
  const { joinedGroups, toggleGroup } = useGroups();

  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [newSkill, setNewSkill] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [skillSuggestions] = useState(skills_default);
  const [removeConfirm, setRemoveConfirm] = useState<"cover" | "avatar" | "profile" | null>(null);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // Persist every time profile changes
  useEffect(() => { saveToStorage(profile); }, [profile]);

  const pct = calcCompletion(profile);
  const hint = completionHint(profile);

  const pickFile = (ref: React.RefObject<HTMLInputElement>) => ref.current?.click();

  // Convert to base64 before saving so it persists on refresh
  const onCoverChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const b64 = await fileToBase64(file);
    setProfile((p) => ({ ...p, coverUrl: b64 }));
    e.target.value = "";
  }, []);

  const onAvatarChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const b64 = await fileToBase64(file);
    setProfile((p) => ({ ...p, avatarUrl: b64 }));
    e.target.value = "";
  }, []);

  const openEdit = () => { setDraft({ ...profile }); setEditOpen(true); setSaveSuccess(false); };

  const addSkill = () => {
    const s = newSkill.trim();
    if (s && !draft.skills.includes(s)) setDraft((d) => ({ ...d, skills: [...d.skills, s] }));
    setNewSkill("");
  };

  const removeSkill = (s: string) => setDraft((d) => ({ ...d, skills: d.skills.filter(x => x !== s) }));

  const saveProfile = () => {
    setProfile(draft);
    setSaveSuccess(true);
    setTimeout(() => { setEditOpen(false); setSaveSuccess(false); }, 1800);
  };

  // Remove helpers
  const removeCover  = () => { setProfile(p => ({ ...p, coverUrl: null  })); setRemoveConfirm(null); };
  const removeAvatar = () => { setProfile(p => ({ ...p, avatarUrl: null })); setRemoveConfirm(null); };
  const resetProfile = () => {
    const blank: ProfileData = { name: "", title: "", location: "", bio: "", avatarUrl: null, coverUrl: null, skills: [], openToWork: false };
    setProfile(blank);
    localStorage.removeItem(STORAGE_KEY);
    setRemoveConfirm(null);
  };

  const displayName   = profile.name     || "Alex Morgan";
  const displayTitle  = profile.title    || "Senior Cloud Architect at Vertex Labs";
  const displayLoc    = profile.location || "San Francisco, CA";
  const displayBio    = profile.bio      || "Senior Cloud Architect with 10+ years designing resilient, multi-cloud infrastructures. Specializing in Kubernetes, Zero Trust security, and FinOps optimization.";
  const displaySkills = profile.skills.length > 0 ? profile.skills : skills_default;

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">

      {/* ── Cover + Avatar ── */}
      <Card className="overflow-hidden p-0">
        <input ref={coverInputRef}  type="file" accept="image/*" className="hidden" onChange={onCoverChange} />
        <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={onAvatarChange} />

        {/* Cover */}
        <div
          className="relative h-40 sm:h-52 group"
          style={profile.coverUrl
            ? { backgroundImage: `url(${profile.coverUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
            : { background: "linear-gradient(135deg, #1E4D9B 0%, #2E86C1 50%, #17A589 100%)" }
          }
        >
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            {profile.coverUrl && (
              <button
                onClick={() => setRemoveConfirm("cover")}
                className="flex items-center gap-1.5 rounded-full bg-red-500/80 px-3 py-1.5 text-xs text-white hover:bg-red-600 transition backdrop-blur-sm"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove cover
              </button>
            )}
            <button
              onClick={() => pickFile(coverInputRef)}
              className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-xs text-white hover:bg-black/60 transition backdrop-blur-sm"
            >
              <Camera className="h-3.5 w-3.5" /> {profile.coverUrl ? "Change cover" : "Edit cover"}
            </button>
          </div>
        </div>

        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="relative -mt-16 group">
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt={displayName} className="h-24 w-24 rounded-full ring-4 ring-white object-cover sm:h-28 sm:w-28" />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-blue-900 ring-4 ring-white text-white text-2xl font-bold sm:h-28 sm:w-28">
                    {displayName.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase()}
                  </div>
                )}
                {/* Avatar camera btn */}
                <button
                  onClick={() => pickFile(avatarInputRef)}
                  className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition"
                  title="Change photo"
                >
                  <Camera className="h-3.5 w-3.5 text-gray-600" />
                </button>
                {/* Avatar remove btn — shown on hover */}
                {profile.avatarUrl && (
                  <button
                    onClick={() => setRemoveConfirm("avatar")}
                    className="absolute top-0 left-0 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white shadow-md opacity-0 group-hover:opacity-100 transition"
                    title="Remove photo"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-green-500 ring-2 ring-white" />
              </div>

              <div className="pb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-bold sm:text-2xl">{displayName}</h1>
                  <BadgeCheck className="h-5 w-5 text-blue-500" />
                  {pct === 100 && (
                    <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-700 border border-purple-200">🏆 Platinum Partner</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{displayTitle}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {displayLoc}</span>
                  <span className="flex items-center gap-1 font-medium text-blue-600"><Users className="h-3 w-3" /> 487 connections</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pb-1">
              <Button size="sm" onClick={openEdit} className="gap-1.5">
                <Edit2 className="h-3.5 w-3.5" /> Edit Profile
              </Button>
              {/* Reset entire profile */}
              {pct > 0 && (
                <Button size="sm" variant="outline" className="gap-1.5 text-red-500 border-red-200 hover:bg-red-50" onClick={() => setRemoveConfirm("profile")}>
                  <Trash2 className="h-3.5 w-3.5" /> Reset Profile
                </Button>
              )}
            </div>
          </div>

          {/* Profile Completion */}
          <div className={`mt-4 rounded-xl border p-3 ${pct === 100 ? "bg-green-50 border-green-200" : pct === 0 ? "bg-gray-50 border-gray-200" : "bg-blue-50 border-blue-100"}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-xs font-semibold ${pct === 100 ? "text-green-700" : pct === 0 ? "text-gray-500" : "text-blue-700"}`}>
                {pct === 100 ? "✅ Profile Complete!" : pct === 0 ? "Profile not set up yet" : "Profile Completion"}
              </span>
              <span className={`text-xs font-bold ${pct === 100 ? "text-green-700" : pct === 0 ? "text-gray-400" : "text-blue-700"}`}>{pct}%</span>
            </div>
            <Progress value={pct} className="h-2" />
            <p className={`mt-1.5 text-xs ${pct === 100 ? "text-green-600" : pct === 0 ? "text-gray-400" : "text-blue-600"}`}>{pct === 0 ? "Click 'Edit Profile' to get started" : hint}</p>
          </div>

          <p className="mt-4 text-sm text-foreground leading-relaxed">{displayBio}</p>

          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { icon: <Users className="h-4 w-4 text-blue-500" />, label: "Connections", value: "487" },
              { icon: <TrendingUp className="h-4 w-4 text-green-500" />, label: "Profile views", value: "1,240" },
              { icon: <BookOpen className="h-4 w-4 text-purple-500" />, label: "Posts", value: "34" },
              { icon: <Star className="h-4 w-4 text-yellow-500" />, label: "Endorsements", value: "252" },
              { icon: <Users className="h-4 w-4 text-accent" />, label: "Following Groups", value: String(joinedGroups.length) },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 border border-gray-100">
                {stat.icon}
                <div>
                  <div className="text-sm font-bold leading-none">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* ── Tabs ── */}
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="company">Company</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <Card className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold">Skills & Expertise</h2>
                  <Button size="sm" variant="ghost" className="text-xs text-blue-600" onClick={openEdit}>+ Add skill</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {displaySkills.map((s) => (
                    <div key={s} className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 hover:bg-blue-50 hover:border-blue-200 transition cursor-pointer">
                      <span className="text-sm font-medium">{s}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h2 className="flex items-center gap-2 text-base font-semibold mb-4"><Briefcase className="h-4 w-4 text-blue-600" /> Experience</h2>
                <div className="space-y-5">
                  {experience.map((e, i) => (
                    <div key={e.role}>
                      <div className="flex gap-3">
                        <img src={e.logo} alt={e.org} className="h-12 w-12 rounded-lg flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-sm">{e.role}</div>
                          <div className="text-sm text-blue-600 font-medium">{e.org}</div>
                          <div className="text-xs text-muted-foreground">{e.type} · {e.time} · {e.duration}</div>
                        </div>
                      </div>
                      {i < experience.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h2 className="flex items-center gap-2 text-base font-semibold mb-4"><GraduationCap className="h-4 w-4 text-blue-600" /> Education</h2>
                <div className="space-y-5">
                  {education.map((e, i) => (
                    <div key={e.school}>
                      <div className="flex gap-3">
                        <img src={e.logo} alt={e.school} className="h-12 w-12 rounded-lg flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-sm">{e.school}</div>
                          <div className="text-sm text-muted-foreground">{e.degree}</div>
                          <div className="text-xs text-muted-foreground">{e.year}</div>
                        </div>
                      </div>
                      {i < education.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <Card className="p-5">
                <h2 className="mb-3 flex items-center gap-2 text-base font-semibold"><Award className="h-4 w-4 text-yellow-500" /> Certifications</h2>
                <div className="space-y-2">
                  {credentials.map((c) => (
                    <div key={c.name} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${c.color}`}>
                      <span className="text-lg">{c.icon}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold truncate">{c.name}</div>
                        <div className="text-xs opacity-70">{c.issuer}</div>
                      </div>
                      <BadgeCheck className="h-4 w-4 shrink-0" />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h2 className="mb-3 text-base font-semibold">Endorsements</h2>
                <div className="space-y-3">
                  {endorsements.map((e) => (
                    <div key={e.name} className="flex items-center gap-3">
                      <img src={e.avatar} alt={e.name} className="h-9 w-9 rounded-full flex-shrink-0 object-cover" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">{e.name}</div>
                        <div className="text-xs text-muted-foreground">{e.role}</div>
                        <Badge variant="secondary" className="mt-1 text-xs">{e.skill}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4 border-green-200 bg-green-50">
                <div className="flex items-center gap-2 mb-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  <h2 className="text-sm font-semibold text-green-800">Open to Opportunities</h2>
                </div>
                <p className="text-xs text-green-700">Available for consulting, advisory, and speaking roles.</p>
                <Button size="sm" variant="outline" className="mt-3 w-full border-green-300 text-green-700 text-xs">
                  <ExternalLink className="mr-1.5 h-3 w-3" /> View details
                </Button>
              </Card>

              {/* Following Groups */}
              {joinedGroups.length > 0 && (
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-semibold flex items-center gap-2">
                      <Users className="h-4 w-4 text-accent" />
                      Following Groups
                      <span className="ml-1 rounded-full bg-accent/10 text-accent text-xs font-bold px-2 py-0.5">
                        +{joinedGroups.length}
                      </span>
                    </h2>
                  </div>
                  <div className="space-y-2">
                    {joinedGroups.map((g) => (
                      <div key={g} className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-white text-xs font-bold">
                            {g[0]}
                          </div>
                          <span className="text-xs font-medium truncate">{g}</span>
                        </div>
                        <button
                          onClick={() => toggleGroup(g)}
                          className="ml-2 shrink-0 rounded-full border border-red-200 bg-white px-2 py-0.5 text-[10px] font-medium text-red-500 hover:bg-red-50 transition"
                        >
                          Leave
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4 mt-4">
          {activityPosts.map((post, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-start gap-3">
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt="Alex" className="h-11 w-11 rounded-full flex-shrink-0 object-cover" />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-blue-900 text-white text-sm font-bold flex-shrink-0">AM</div>
                )}
                <div className="flex-1">
                  <div className="text-sm"><span className="font-semibold">{displayName}</span><span className="text-muted-foreground"> · {post.time}</span></div>
                  <p className="mt-2 text-sm leading-relaxed">{post.content}</p>
                  {post.image && <img src={post.image} alt="post" className="mt-3 rounded-lg w-full object-cover max-h-48" />}
                  <div className="mt-3 flex gap-4 text-xs text-muted-foreground border-t pt-3">
                    <button className="flex items-center gap-1 hover:text-blue-600"><ThumbsUp className="h-3.5 w-3.5" /> {post.likes}</button>
                    <button className="flex items-center gap-1 hover:text-blue-600"><MessageCircle className="h-3.5 w-3.5" /> {post.comments}</button>
                    <button className="flex items-center gap-1 hover:text-blue-600"><Share2 className="h-3.5 w-3.5" /> {post.shares}</button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="company" className="mt-4">
          <Card className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <img src="https://ui-avatars.com/api/?name=Vertex+Labs&background=1E4D9B&color=fff&size=80&bold=true&rounded=true" alt="Vertex Labs" className="h-20 w-20 rounded-xl" />
              <div>
                <h2 className="text-xl font-bold">Vertex Labs</h2>
                <p className="text-sm text-muted-foreground">Cloud Consulting · 320 employees</p>
                <span className="inline-flex items-center gap-1 mt-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-700 border border-purple-200">🏆 TechNova Platinum Partner</span>
              </div>
              <Button className="sm:ml-auto" variant="outline">Follow company</Button>
            </div>
            <Separator className="my-5" />
            <p className="text-sm leading-relaxed">Vertex Labs helps enterprises modernize critical workloads through outcome-driven cloud engagements.</p>
            <h3 className="mt-5 mb-3 text-sm font-semibold flex items-center gap-2"><Users className="h-4 w-4 text-blue-600" /> Team Directory</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {teamMembers.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-xl border p-3 hover:bg-gray-50 transition cursor-pointer">
                  <img src={m.avatar} alt={m.name} className="h-12 w-12 rounded-full flex-shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold">{m.name}</div>
                    <div className="text-xs text-muted-foreground">{m.role}</div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-xs shrink-0">Connect</Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ── Edit Profile Modal ── */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>

          {saveSuccess ? (
            <div className="py-8 text-center space-y-3">
              <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 className="h-9 w-9 text-green-500" />
                </div>
              </div>
              <p className="text-lg font-bold">Profile Updated Successfully! ✅</p>
              <p className="text-sm text-muted-foreground">Your profile is now <span className="font-bold text-foreground">{calcCompletion(draft)}%</span> complete and saved.</p>
              {calcCompletion(draft) === 100 && (
                <p className="text-sm font-semibold text-green-600">🎉 Congratulations! Your profile is 100% complete!</p>
              )}
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              {/* Live completion preview */}
              <div className={`rounded-xl border p-3 ${calcCompletion(draft) === 100 ? "bg-green-50 border-green-200" : "bg-blue-50 border-blue-100"}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-blue-700">Profile Completion</span>
                  <span className="text-xs font-bold text-blue-700">{calcCompletion(draft)}%</span>
                </div>
                <Progress value={calcCompletion(draft)} className="h-1.5" />
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <Label className="text-xs">Full Name *</Label>
                <div className="flex gap-2">
                  <Input placeholder="e.g. Alex Morgan" value={draft.name} onChange={(e) => setDraft(d => ({ ...d, name: e.target.value }))} className="h-9 text-sm flex-1" />
                  {draft.name && <Button size="sm" variant="ghost" className="h-9 px-2 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => setDraft(d => ({ ...d, name: "" }))}><X className="h-4 w-4" /></Button>}
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <Label className="text-xs">Job Title *</Label>
                <div className="flex gap-2">
                  <Input placeholder="e.g. Senior Cloud Architect at Vertex Labs" value={draft.title} onChange={(e) => setDraft(d => ({ ...d, title: e.target.value }))} className="h-9 text-sm flex-1" />
                  {draft.title && <Button size="sm" variant="ghost" className="h-9 px-2 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => setDraft(d => ({ ...d, title: "" }))}><X className="h-4 w-4" /></Button>}
                </div>
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <Label className="text-xs">Location</Label>
                <div className="flex gap-2">
                  <Input placeholder="e.g. San Francisco, CA" value={draft.location} onChange={(e) => setDraft(d => ({ ...d, location: e.target.value }))} className="h-9 text-sm flex-1" />
                  {draft.location && <Button size="sm" variant="ghost" className="h-9 px-2 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => setDraft(d => ({ ...d, location: "" }))}><X className="h-4 w-4" /></Button>}
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs">Bio</Label>
                  {draft.bio && <button onClick={() => setDraft(d => ({ ...d, bio: "" }))} className="text-[11px] text-red-400 hover:text-red-600 flex items-center gap-0.5"><X className="h-3 w-3" />Remove bio</button>}
                </div>
                <Textarea placeholder="Tell the community about yourself…" value={draft.bio} onChange={(e) => setDraft(d => ({ ...d, bio: e.target.value }))} className="text-sm resize-none" rows={4} maxLength={500} />
                <p className="text-[11px] text-muted-foreground">{draft.bio.length}/500</p>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <Label className="text-xs">Skills</Label>
                <div className="flex gap-2">
                  <Input placeholder="Add a skill…" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addSkill()} className="h-9 text-sm flex-1" />
                  <Button size="sm" variant="outline" className="h-9 px-3" onClick={addSkill}><Plus className="h-4 w-4" /></Button>
                </div>
                {/* Quick-add suggestions */}
                <div className="flex flex-wrap gap-1.5">
                  {skillSuggestions.filter(s => !draft.skills.includes(s)).slice(0, 5).map(s => (
                    <button key={s} onClick={() => setDraft(d => ({ ...d, skills: [...d.skills, s] }))}
                      className="rounded-full border border-dashed border-gray-300 bg-gray-50 px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary hover:text-primary transition">
                      + {s}
                    </button>
                  ))}
                </div>
                {/* Added skills with remove */}
                {draft.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {draft.skills.map((s) => (
                      <span key={s} className="flex items-center gap-1 rounded-full bg-blue-100 text-blue-700 px-2.5 py-1 text-xs font-medium">
                        {s}
                        <button onClick={() => removeSkill(s)} className="ml-0.5 hover:text-red-500"><X className="h-3 w-3" /></button>
                      </span>
                    ))}
                  </div>
                )}
                {draft.skills.length > 0 && (
                  <button onClick={() => setDraft(d => ({ ...d, skills: [] }))} className="text-[11px] text-red-400 hover:text-red-600 flex items-center gap-0.5 mt-1">
                    <Trash2 className="h-3 w-3" /> Remove all skills
                  </button>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="flex-1 gap-1.5" onClick={saveProfile} disabled={!draft.name.trim()}>
                  <CheckCircle2 className="h-4 w-4" /> Save Profile
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => setEditOpen(false)}>Cancel</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Remove Confirm Dialog ── */}
      <Dialog open={!!removeConfirm} onOpenChange={() => setRemoveConfirm(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>
              {removeConfirm === "cover"   ? "Remove Cover Photo?"   :
               removeConfirm === "avatar"  ? "Remove Profile Photo?" :
               "Reset Entire Profile?"}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {removeConfirm === "cover"   ? "Your cover photo will be removed and replaced with the default gradient." :
             removeConfirm === "avatar"  ? "Your profile photo will be removed and replaced with initials." :
             "This will clear your name, bio, location, skills, and all photos. This cannot be undone."}
          </p>
          <div className="flex gap-2 pt-2">
            <Button variant="destructive" className="flex-1" onClick={
              removeConfirm === "cover"   ? removeCover  :
              removeConfirm === "avatar"  ? removeAvatar :
              resetProfile
            }>
              <Trash2 className="h-4 w-4 mr-1.5" />
              {removeConfirm === "profile" ? "Yes, Reset Everything" : "Yes, Remove"}
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => setRemoveConfirm(null)}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}