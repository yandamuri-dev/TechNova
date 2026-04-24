import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Users, Plus, ArrowUp, MessageCircle, Clock, CheckCircle2, Trash2 } from "lucide-react";
import { groups } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";
import { useGroups } from "@/lib/groups-context";
import { useState } from "react";

export const Route = createFileRoute("/groups")({
  head: () => ({ meta: [{ title: "Industry Discussions & Groups — TechNova" }] }),
  component: GroupsPage,
});

const groupPosts = [
  { id: 1, author: "Priya Sharma", avatar: "PS", title: "How are you handling cross-region data residency in event sourcing?", upvotes: 84, replies: 23, time: "3h" },
  { id: 2, author: "Marcus Lee", avatar: "ML", title: "Best Terraform module structure for multi-account orgs?", upvotes: 62, replies: 41, time: "6h" },
  { id: 3, author: "Elena Rossi", avatar: "ER", title: "Practical zero-trust onboarding for legacy workloads — share your playbook.", upvotes: 47, replies: 19, time: "1d" },
];

function GroupsPage() {
  const { isJoined, toggleGroup } = useGroups();
  // Track pending "Request to join" for private groups
  const [pendingRequest, setPendingRequest] = useState<Set<string>>(new Set());
  // Dialog state for creating new group
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupCategory, setNewGroupCategory] = useState("");
  // Store custom created groups
  const [customGroups, setCustomGroups] = useState<Array<{ id: number; name: string; members: number; posts: number; category: string; private: boolean }>>([]);

  const toggleRequest = (name: string) => {
    setPendingRequest((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  const handleCreateGroup = () => {
    if (newGroupName.trim() && newGroupCategory.trim()) {
      const newGroup = {
        id: Date.now(),
        name: newGroupName.trim(),
        members: 1,
        posts: 0,
        category: newGroupCategory.trim(),
        private: false
      };
      setCustomGroups(prev => [...prev, newGroup]);
      setNewGroupName("");
      setNewGroupCategory("");
      setCreateDialogOpen(false);
    }
  };

  const handleDeleteGroup = (groupId: number) => {
    setCustomGroups(prev => prev.filter(g => g.id !== groupId));
  };

  // Check if a group is a custom group
  const isCustomGroup = (groupId: number) => {
    return customGroups.some(g => g.id === groupId);
  };

  // Combine mock groups and custom groups
  const allGroups = [...groups, ...customGroups];

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6">
      <PageHeader
        title="Industry Discussions & Groups"
        description="Browse, join, and contribute to topical communities."
        action={
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="mr-1.5 h-4 w-4" />Create group</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Group</DialogTitle>
                <DialogDescription>
                  Create a new group for industry discussions and collaboration.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="group-name">Group Name</Label>
                  <Input
                    id="group-name"
                    placeholder="Enter group name"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="group-category">Category</Label>
                  <Input
                    id="group-category"
                    placeholder="e.g., Cloud Architecture, DevOps, Security"
                    value={newGroupCategory}
                    onChange={(e) => setNewGroupCategory(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateGroup}>Create Group</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="browse">
        <TabsList>
          <TabsTrigger value="browse">Browse groups</TabsTrigger>
          <TabsTrigger value="feed">Group feed</TabsTrigger>
          <TabsTrigger value="qa">Q&amp;A forum</TabsTrigger>
        </TabsList>

        {/* ── BROWSE ── */}
        <TabsContent value="browse">
          <Card className="divide-y divide-gray-100 p-0 mt-2">
            {allGroups.map((g) => {
              const joined  = isJoined(g.name);
              const pending = pendingRequest.has(g.name);

              return (
                <div key={g.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition">
                  {/* Icon */}
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-base font-bold text-white">
                    {g.name.charAt(0)}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900 truncate">{g.name}</span>
                      {g.private && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                          <Lock className="h-3 w-3" /> Private
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" />{g.members.toLocaleString()} members</span>
                      <span>{g.posts} posts/week</span>
                      <span className="text-blue-600">{g.category}</span>
                    </div>
                  </div>

                  {/* Action button */}
                  {g.private ? (
                    // Private group — Request / Pending / Withdraw
                    <button
                      onClick={() => toggleRequest(g.name)}
                      title={pending ? "Click to withdraw request" : "Request to join this private group"}
                      className={`flex-shrink-0 h-8 px-4 text-xs font-medium rounded-md border transition-all flex items-center gap-1.5 ${
                        pending
                          ? "border-amber-300 bg-amber-50 text-amber-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          : "border-blue-600 text-blue-600 hover:bg-blue-50"
                      }`}
                    >
                      {pending ? <><Clock className="h-3 w-3" /> Pending</> : "Request to join"}
                    </button>
                  ) : (
                    // Public group — Join / Joined (leave)
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleGroup(g.name)}
                        title={joined ? "Click to leave group" : "Join this group"}
                        className={`flex-shrink-0 h-8 px-4 text-xs font-medium rounded-md border transition-all flex items-center gap-1.5 ${
                          joined
                            ? "border-green-300 bg-green-50 text-green-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                            : "border-blue-600 text-blue-600 hover:bg-blue-50"
                        }`}
                      >
                        {joined ? <><CheckCircle2 className="h-3.5 w-3.5" /> Joined</> : "Join"}
                      </button>
                      {/* Delete button for custom groups */}
                      {customGroups.some(cg => cg.id === g.id) && (
                        <button
                          onClick={() => handleDeleteGroup(g.id)}
                          title="Delete this group"
                          className="flex-shrink-0 h-8 px-2 text-xs font-medium rounded-md border border-red-300 bg-red-50 text-red-600 hover:bg-red-100 transition-all flex items-center"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </Card>
        </TabsContent>

        {/* ── GROUP FEED ── */}
        <TabsContent value="feed" className="space-y-2 mt-2">
          {groupPosts.map((p) => (
            <Card key={p.id} className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-semibold text-white">{p.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-semibold text-gray-800">{p.author}</span> · in Cloud Architects Guild · {p.time}
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-900">{p.title}</p>
                  <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                    <button className="flex items-center gap-1 hover:text-blue-600"><ArrowUp className="h-3 w-3" />{p.upvotes}</button>
                    <button className="flex items-center gap-1 hover:text-blue-600"><MessageCircle className="h-3 w-3" />{p.replies} replies</button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* ── Q&A ── */}
        <TabsContent value="qa" className="space-y-2 mt-2">
          {groupPosts.map((p) => (
            <Card key={p.id} className="flex gap-4 p-4">
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <button className="rounded p-1 hover:bg-gray-100"><ArrowUp className="h-4 w-4 text-gray-500" /></button>
                <span className="text-sm font-bold text-gray-700">{p.upvotes}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-blue-700 hover:underline cursor-pointer">{p.title}</h3>
                <div className="mt-1 text-xs text-muted-foreground">Asked by {p.author} · {p.time} · {p.replies} answers</div>
                <div className="mt-2 flex gap-1.5">
                  <Badge variant="secondary" className="text-xs py-0">architecture</Badge>
                  <Badge variant="secondary" className="text-xs py-0">discussion</Badge>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
