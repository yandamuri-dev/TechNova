import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, UserPlus, Sparkles, Users, Clock, CheckCircle2, Lock, MessageSquare, Zap } from "lucide-react";
import { people, companies } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";
import { useRole } from "@/lib/role-context";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export const Route = createFileRoute("/networking")({
  head: () => ({ meta: [{ title: "Networking & Connections — TechNova" }] }),
  component: NetworkingPage,
});

function NetworkingPage() {
  const [pending, setPending] = useState<Set<string>>(new Set());
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [messageTarget, setMessageTarget] = useState<string>("");
  const { unlockedTiers } = useRole();
  const navigate = useNavigate();

  // User has messaging access if they have any paid partner tier
  const hasMessagingAccess = unlockedTiers.length > 0;

  const handleMessage = (name: string) => {
    if (hasMessagingAccess) {
      navigate({ to: "/messages" });
    } else {
      setMessageTarget(name);
      setShowUpgrade(true);
    }
  };

  const toggleConnect = (name: string) => {
    setPending((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6">
      <PageHeader title="Networking & Connections" description="Grow your professional network and follow companies." />
      <Tabs defaultValue="people">
        <TabsList>
          <TabsTrigger value="people">People</TabsTrigger>
          <TabsTrigger value="companies">Companies</TabsTrigger>
          <TabsTrigger value="recommended">Recommended for you</TabsTrigger>
        </TabsList>

        {/* ── PEOPLE ── */}
        <TabsContent value="people">
          <Card className="divide-y divide-gray-100 p-0 mt-2">
            {people.map((p) => {
              const isPending = pending.has(p.name);
              return (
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
                    <button
                      onClick={() => toggleConnect(p.name)}
                      title={isPending ? "Click to withdraw request" : "Send connection request"}
                      className={`h-8 px-3 text-xs font-medium rounded-md border transition-all flex items-center gap-1.5 ${
                        isPending
                          ? "border-amber-300 bg-amber-50 text-amber-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          : "border-blue-600 text-blue-600 hover:bg-blue-50"
                      }`}
                    >
                      {isPending
                        ? <><Clock className="h-3 w-3" /> Pending</>
                        : <><UserPlus className="h-3 w-3" /> Connect</>
                      }
                    </button>
                    <button
                      onClick={() => handleMessage(p.name)}
                      className="h-8 px-3 text-xs font-medium rounded-md text-gray-600 hover:bg-gray-100 transition-all flex items-center gap-1.5 relative"
                    >
                      {!hasMessagingAccess && <Lock className="h-3 w-3 text-gray-400" />}
                      Message
                    </button>
                  </div>
                </div>
              );
            })}
          </Card>
        </TabsContent>

        {/* ── COMPANIES ── */}
        <TabsContent value="companies">
          <Card className="divide-y divide-gray-100 p-0 mt-2">
            {companies.map((c) => {
              const isFollowing = pending.has(`company-${c.name}`);
              return (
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
                  <button
                    onClick={() => toggleConnect(`company-${c.name}`)}
                    className={`h-8 px-4 text-xs font-medium rounded-md border transition-all flex items-center gap-1.5 flex-shrink-0 ${
                      isFollowing
                        ? "border-green-300 bg-green-50 text-green-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                        : "border-blue-600 text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    {isFollowing ? <><CheckCircle2 className="h-3.5 w-3.5" /> Following</> : "Follow"}
                  </button>
                </div>
              );
            })}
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
              {people.slice(0, 3).map((p) => {
                const isPending = pending.has(p.name);
                return (
                  <div key={p.name} className="flex items-center gap-3 py-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-white">{p.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{p.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{p.title}</div>
                    </div>
                    <button
                      onClick={() => toggleConnect(p.name)}
                      title={isPending ? "Click to withdraw request" : "Send connection request"}
                      className={`h-7 px-3 text-xs font-medium rounded-md border transition-all flex items-center gap-1.5 flex-shrink-0 ${
                        isPending
                          ? "border-amber-300 bg-amber-50 text-amber-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          : "border-blue-600 text-blue-600 hover:bg-blue-50"
                      }`}
                    >
                      {isPending ? <><Clock className="h-3 w-3" /> Pending</> : "Connect"}
                    </button>
                  </div>
                );
              })}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ── Upgrade to Pro Modal ── */}
      <Dialog open={showUpgrade} onOpenChange={setShowUpgrade}>
        <DialogContent className="max-w-sm p-0 overflow-hidden">
          {/* Top gradient */}
          <div className="h-1.5 w-full bg-gradient-to-r from-amber-300 via-purple-500 to-indigo-600" />

          <div className="p-6 space-y-4 text-center">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-purple-100">
                <Lock className="h-7 w-7 text-purple-600" />
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold">Messaging is a Partner Feature</h2>
              <p className="text-sm text-muted-foreground">
                Upgrade to a Partner plan to message <span className="font-semibold text-foreground">{messageTarget}</span> and connect directly with professionals.
              </p>
            </div>

            {/* Benefits */}
            <div className="rounded-xl bg-secondary p-4 text-left space-y-2">
              <p className="text-xs font-semibold text-foreground mb-1">What you get with a Partner plan:</p>
              {[
                { icon: "💬", text: "Unlimited direct messaging" },
                { icon: "🤝", text: "Priority connection requests" },
                { icon: "📊", text: "Partner dashboard & analytics" },
                { icon: "🏆", text: "Verified partner badge" },
                { icon: "🎯", text: "AI-powered recommendations" },
              ].map((b) => (
                <div key={b.text} className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <span className="text-base">{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>

            {/* Plans row */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: "Silver", color: "from-slate-300 to-slate-500", price: "$10K" },
                { name: "Gold",   color: "from-amber-300 to-amber-600", price: "$50K" },
                { name: "Platinum", color: "from-purple-400 to-indigo-600", price: "$200K" },
              ].map((plan) => (
                <button
                  key={plan.name}
                  onClick={() => {
                    setShowUpgrade(false);
                    navigate({ to: "/partner-payment", search: { plan: plan.name, price: plan.price } });
                  }}
                  className={`rounded-xl bg-gradient-to-br ${plan.color} p-2.5 text-white text-center hover:opacity-90 transition`}
                >
                  <div className="text-xs font-bold">{plan.name}</div>
                  <div className="text-[10px] opacity-80">{plan.price}/yr</div>
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <Button
                className="w-full gap-2"
                onClick={() => { setShowUpgrade(false); navigate({ to: "/partner-plan" }); }}
              >
                <Zap className="h-4 w-4" /> View All Plans & Upgrade
              </Button>
              <button
                onClick={() => setShowUpgrade(false)}
                className="text-xs text-muted-foreground hover:text-foreground transition"
              >
                Maybe later
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}