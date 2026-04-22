import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  BadgeCheck, MapPin, Briefcase, Award, ThumbsUp,
  MessageCircle, Share2, UserPlus, Mail, GraduationCap,
  Camera, Star, TrendingUp, Users, BookOpen, ExternalLink
} from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — TechNova" }] }),
  component: ProfilePage,
});

const skills = [
  { name: "Cloud Architecture", endorsements: 48 },
  { name: "Kubernetes", endorsements: 36 },
  { name: "Zero Trust", endorsements: 29 },
  { name: "FinOps", endorsements: 24 },
  { name: "Multi-region", endorsements: 21 },
  { name: "Terraform", endorsements: 19 },
  { name: "AWS", endorsements: 44 },
  { name: "Azure", endorsements: 31 },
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
  { name: "Priya Sharma", role: "Director of Engineering", skill: "Cloud Architecture", avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=E91E8C&color=fff&size=40&bold=true&rounded=true" },
  { name: "Marcus Lee", role: "Principal Consultant", skill: "Kubernetes", avatar: "https://ui-avatars.com/api/?name=Marcus+Lee&background=1E4D9B&color=fff&size=40&bold=true&rounded=true" },
  { name: "Sara Chen", role: "Cloud Security Lead", skill: "Zero Trust", avatar: "https://ui-avatars.com/api/?name=Sara+Chen&background=17A589&color=fff&size=40&bold=true&rounded=true" },
  { name: "David Kumar", role: "Solutions Architect", skill: "FinOps", avatar: "https://ui-avatars.com/api/?name=David+Kumar&background=F39C12&color=fff&size=40&bold=true&rounded=true" },
];

const teamMembers = [
  { name: "Priya Sharma", role: "Director, Engineering", avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=E91E8C&color=fff&size=56&bold=true&rounded=true" },
  { name: "Marcus Lee", role: "Principal Consultant", avatar: "https://ui-avatars.com/api/?name=Marcus+Lee&background=1E4D9B&color=fff&size=56&bold=true&rounded=true" },
  { name: "Elena Rossi", role: "Security Lead", avatar: "https://ui-avatars.com/api/?name=Elena+Rossi&background=8E44AD&color=fff&size=56&bold=true&rounded=true" },
  { name: "James Okafor", role: "Principal Engineer", avatar: "https://ui-avatars.com/api/?name=James+Okafor&background=17A589&color=fff&size=56&bold=true&rounded=true" },
];

const activityPosts = [
  { content: "Excited to share notes from this week's TechNova architecture review — focusing on event-driven patterns at scale.", likes: 142, comments: 24, shares: 8, time: "2h ago", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=300&fit=crop" },
  { content: "Just wrapped a deep-dive on multi-region failover patterns. Sharing the decision matrix we use internally — would love feedback from other practitioners.", likes: 89, comments: 16, shares: 5, time: "1d ago", image: null },
  { content: "Proud to announce I've earned the TechNova Master Partner Architect certification! Thank you to the team at Vertex Labs for the incredible support.", likes: 317, comments: 48, shares: 12, time: "3d ago", image: null },
];

function ProfilePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
      <Card className="overflow-hidden p-0">
        <div className="relative h-40 sm:h-52" style={{ background: "linear-gradient(135deg, #1E4D9B 0%, #2E86C1 50%, #17A589 100%)" }}>
          <button className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1.5 text-xs text-white hover:bg-black/50 transition">
            <Camera className="h-3.5 w-3.5" /> Edit cover
          </button>
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="relative -mt-16">
                <img src="https://ui-avatars.com/api/?name=Alex+Morgan&background=1E4D9B&color=fff&size=112&bold=true&rounded=true" alt="Alex Morgan" className="h-24 w-24 rounded-full ring-4 ring-white sm:h-28 sm:w-28" />
                <button className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md border border-gray-200">
                  <Camera className="h-3.5 w-3.5 text-gray-600" />
                </button>
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-green-500 ring-2 ring-white" />
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-bold sm:text-2xl">Alex Morgan</h1>
                  <BadgeCheck className="h-5 w-5 text-blue-500" />
                  <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-700 border border-purple-200">🏆 Platinum Partner</span>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">Senior Cloud Architect at Vertex Labs</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> San Francisco, CA</span>
                  <span className="flex items-center gap-1 font-medium text-blue-600"><Users className="h-3 w-3" /> 487 connections</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pb-1">
              <Button size="sm"><UserPlus className="mr-1.5 h-4 w-4" />Connect</Button>
              <Button size="sm" variant="outline">Follow</Button>
              <Button size="sm" variant="outline"><Mail className="mr-1.5 h-4 w-4" />Message</Button>
            </div>
          </div>
          <div className="mt-4 rounded-xl bg-blue-50 border border-blue-100 p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-blue-700">Profile Completion</span>
              <span className="text-xs font-bold text-blue-700">85%</span>
            </div>
            <Progress value={85} className="h-2" />
            <p className="mt-1.5 text-xs text-blue-600">Add a bio to reach 100% and boost visibility</p>
          </div>
          <p className="mt-4 text-sm text-foreground leading-relaxed">Senior Cloud Architect with 10+ years designing resilient, multi-cloud infrastructures. Specializing in Kubernetes, Zero Trust security, and FinOps optimization. TechNova Platinum Partner and Master Partner Architect.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { icon: <Users className="h-4 w-4 text-blue-500" />, label: "Connections", value: "487" },
              { icon: <TrendingUp className="h-4 w-4 text-green-500" />, label: "Profile views", value: "1,240" },
              { icon: <BookOpen className="h-4 w-4 text-purple-500" />, label: "Posts", value: "34" },
              { icon: <Star className="h-4 w-4 text-yellow-500" />, label: "Endorsements", value: "252" },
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
                  <Button size="sm" variant="ghost" className="text-xs text-blue-600">+ Add skill</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <div key={s.name} className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 hover:bg-blue-50 hover:border-blue-200 transition cursor-pointer">
                      <span className="text-sm font-medium">{s.name}</span>
                      <span className="text-xs text-muted-foreground">· {s.endorsements}</span>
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
                      <img src={e.avatar} alt={e.name} className="h-9 w-9 rounded-full flex-shrink-0" />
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
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4 mt-4">
          {activityPosts.map((post, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-start gap-3">
                <img src="https://ui-avatars.com/api/?name=Alex+Morgan&background=1E4D9B&color=fff&size=44&bold=true&rounded=true" alt="Alex" className="h-11 w-11 rounded-full flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm"><span className="font-semibold">Alex Morgan</span><span className="text-muted-foreground"> · {post.time}</span></div>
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
            <p className="text-sm leading-relaxed">Vertex Labs helps enterprises modernize critical workloads through outcome-driven cloud engagements. As a TechNova Platinum partner, we deliver senior architecture, security, and FinOps practices across AWS, Azure, and multi-cloud environments.</p>
            <h3 className="mt-5 mb-3 text-sm font-semibold flex items-center gap-2"><Users className="h-4 w-4 text-blue-600" /> Team Directory</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {teamMembers.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-xl border p-3 hover:bg-gray-50 transition cursor-pointer">
                  <img src={m.avatar} alt={m.name} className="h-12 w-12 rounded-full flex-shrink-0" />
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
    </div>
  );
}
