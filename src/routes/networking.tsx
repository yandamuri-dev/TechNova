import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, UserPlus, Sparkles, Users } from "lucide-react";
import { people, companies } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/networking")({
  head: () => ({ meta: [{ title: "Networking & Connections — TechNova" }] }),
  component: NetworkingPage,
});

function NetworkingPage() {
  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6">
      <PageHeader title="Networking & Connections" description="Grow your professional network and follow companies." />
      <Tabs defaultValue="people">
        <TabsList>
          <TabsTrigger value="people">People</TabsTrigger>
          <TabsTrigger value="companies">Companies</TabsTrigger>
          <TabsTrigger value="recommended">Recommended for you</TabsTrigger>
        </TabsList>

        {/* ── PEOPLE — LinkedIn compact list ── */}
        <TabsContent value="people">
          <Card className="divide-y divide-gray-100 p-0 mt-2">
            {people.map((p) => (
              <div key={p.name} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                  {p.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{p.title}</div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{p.location}</span>
                    <span className="font-medium text-gray-600">{p.mutual} mutual</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button size="sm" variant="outline" className="h-8 px-3 text-xs border-blue-600 text-blue-600 hover:bg-blue-50">
                    <UserPlus className="mr-1 h-3 w-3" />Connect
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 px-3 text-xs text-gray-600">
                    Message
                  </Button>
                </div>
              </div>
            ))}
          </Card>
        </TabsContent>

        {/* ── COMPANIES — compact list ── */}
        <TabsContent value="companies">
          <Card className="divide-y divide-gray-100 p-0 mt-2">
            {companies.map((c) => (
              <div key={c.name} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-base font-bold text-white">
                  {c.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate">{c.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{c.industry}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />{c.followers} followers
                  </div>
                </div>
                <Button size="sm" variant="outline" className="h-8 px-4 text-xs flex-shrink-0 border-blue-600 text-blue-600 hover:bg-blue-50">
                  Follow
                </Button>
              </div>
            ))}
          </Card>
        </TabsContent>

        {/* ── RECOMMENDED ── */}
        <TabsContent value="recommended">
          <Card className="p-5 mt-2">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-blue-500" />
              <h2 className="text-sm font-semibold">Tailored to your interests</h2>
            </div>
            <p className="text-xs text-muted-foreground mb-4">Based on your skills (Cloud Architecture, Zero Trust, FinOps) and the groups you've joined.</p>
            <div className="divide-y divide-gray-100">
              {people.slice(0, 3).map((p) => (
                <div key={p.name} className="flex items-center gap-3 py-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-white">{p.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{p.title}</div>
                  </div>
                  <Button size="sm" variant="outline" className="h-7 px-3 text-xs border-blue-600 text-blue-600 hover:bg-blue-50 flex-shrink-0">Connect</Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
