import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Home, User, Users, BookOpen, Network, Calendar, MessageSquare,
  Handshake, Award, BarChart3, Megaphone, Shield, Bell, Search, Menu, LogOut,
  Settings, X, Sparkles, ChevronRight, Lock, CheckCircle2, Receipt,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useRole, type Role, type PartnerTier } from "@/lib/role-context";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

const baseNav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/groups", label: "Groups", icon: Users },
  { to: "/knowledge", label: "Knowledge Hub", icon: BookOpen },
  { to: "/networking", label: "Networking", icon: Network },
  { to: "/events", label: "Events", icon: Calendar },
  { to: "/messages", label: "Messages", icon: MessageSquare },
] as const;

const partnerNav = [
  { to: "/partner-program", label: "Partner Program", icon: Handshake },
  { to: "/certifications", label: "Certifications", icon: Award },
  { to: "/partner-dashboard", label: "Partner Dashboard", icon: BarChart3 },
  { to: "/partner-comms", label: "Partner Comms", icon: Megaphone },
] as const;

const adminNav = [
  { to: "/admin", label: "Admin Dashboard", icon: Shield },
] as const;

function tierClasses(tier: PartnerTier) {
  if (tier === "Silver") return "bg-gradient-to-r from-slate-300 to-slate-500 text-white";
  if (tier === "Gold") return "bg-gradient-to-r from-amber-300 to-amber-600 text-white";
  return "bg-gradient-to-r from-purple-400 to-indigo-600 text-white";
}

function tierPrice(tier: PartnerTier) {
  if (tier === "Silver") return "$10,000";
  if (tier === "Gold") return "$50,000";
  return "$200,000";
}

const tierBenefits: Record<PartnerTier, string[]> = {
  Silver:   ["Self-service support", "5% incentive bonus", "Annual business review", "Partner badge"],
  Gold:     ["Dedicated account manager", "10% incentive bonus", "Quarterly reviews", "Co-marketing support"],
  Platinum: ["Senior account manager", "15%+ incentive bonus", "Monthly reviews", "Premium co-marketing", "Executive briefings"],
};

export function AppLayout({ children }: { children: ReactNode }) {
  const { role, setRole, tier, setTier, unlockedTiers, purchasedPlans } = useRole();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [paywallTier, setPaywallTier] = useState<PartnerTier | null>(null);

  const userName = user?.name ?? "Alex Morgan";
  const initials = userName.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const nav = [
    ...baseNav,
    ...(role === "Partner" || role === "Admin" ? partnerNav : []),
    ...(role === "Admin" ? adminNav : []),
  ];

  // Intercept tier switch — require payment if not unlocked
  const handleTierSwitch = (t: PartnerTier) => {
    if (unlockedTiers.includes(t)) {
      setRole("Partner");
      setTier(t);
    } else {
      setPaywallTier(t);
    }
  };

  const handleRoleSwitch = (r: Role) => {
    if (r === "Partner") {
      // If no tiers unlocked, go to plan page
      if (unlockedTiers.length === 0) {
        setPaywallTier("Gold"); // default to Gold paywall
        return;
      }
      setRole(r);
    } else {
      setRole(r);
    }
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold">
          T
        </div>
        <span className="text-lg font-semibold tracking-tight text-sidebar-foreground">TechNova</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "mb-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* View Plans CTA */}
      <div className="px-3 pb-3">
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-xs font-semibold text-foreground">Partner Plans</span>
            </div>
            {purchasedPlans.length > 0 && (
              <Link
                to="/my-plans"
                onClick={() => setMobileOpen(false)}
                className="text-[10px] font-semibold text-primary hover:underline flex items-center gap-0.5"
              >
                My Plans ({purchasedPlans.filter(p => p.status === "active").length})
              </Link>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground mb-2.5 leading-relaxed">
            Join as Silver, Gold, or Platinum and unlock exclusive benefits.
          </p>
          <div className="space-y-1.5 mb-3">
            {(["Silver", "Gold", "Platinum"] as PartnerTier[]).map((t) => {
              const unlocked = unlockedTiers.includes(t);
              const purchased = purchasedPlans.find(p => p.tier === t && p.status === "active");
              return (
                <button
                  key={t}
                  onClick={() => {
                    setMobileOpen(false);
                    if (unlocked) {
                      setRole("Partner");
                      setTier(t);
                    } else {
                      setPaywallTier(t);
                    }
                  }}
                  className={cn(
                    "w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all hover:opacity-90",
                    t === "Silver"   && "bg-gradient-to-r from-slate-200 to-slate-300 text-slate-800",
                    t === "Gold"     && "bg-gradient-to-r from-amber-200 to-amber-400 text-amber-900",
                    t === "Platinum" && "bg-gradient-to-r from-purple-200 to-indigo-300 text-indigo-900",
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <Award className="h-3 w-3" />
                    {t}
                  </span>
                  {purchased
                    ? <span className="flex items-center gap-1 text-[9px] font-bold bg-green-600 text-white rounded-full px-1.5 py-0.5">✓ Purchased</span>
                    : unlocked
                    ? <span className="text-[10px] font-semibold text-green-700">Active</span>
                    : <Lock className="h-3 w-3 opacity-50" />
                  }
                </button>
              );
            })}
          </div>
          <div className="flex gap-1.5">
            <Link
              to="/partner-plan"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Sparkles className="h-3 w-3" />
              View Plans
            </Link>
            {purchasedPlans.length > 0 && (
              <Link
                to="/my-plans"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1 rounded-lg border border-primary/30 bg-primary/5 px-2.5 py-1.5 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/10"
              >
                <Receipt className="h-3 w-3" />
                My Plans
              </Link>
            )}
          </div>
        </div>
      </div>

      {role === "Partner" && (
        <div className="border-t border-sidebar-border p-4">
          <div className="text-xs text-muted-foreground mb-2">Active Partner Tier</div>
          <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold shadow-sm", tierClasses(tier))}>
            <Award className="h-3.5 w-3.5" />
            {tier}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-sidebar-border bg-sidebar">
        {SidebarContent}
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-sidebar shadow-xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:bg-muted"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border bg-card px-4 sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>

          <div className="relative hidden md:block w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search people, groups, content…" className="pl-9 bg-secondary border-0" />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Role switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hidden sm:flex">
                  Viewing as: <span className="ml-1 font-semibold">{role}{role === "Partner" ? ` · ${tier}` : ""}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(["Member", "Admin"] as Role[]).map((r) => (
                  <DropdownMenuItem key={r} onClick={() => handleRoleSwitch(r)} className="flex items-center justify-between">
                    <span>{r}</span>
                    {role === r && <CheckCircle2 className="h-4 w-4 text-primary" />}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Partner Tiers</DropdownMenuLabel>
                {(["Silver", "Gold", "Platinum"] as PartnerTier[]).map((t) => {
                  const unlocked = unlockedTiers.includes(t);
                  return (
                    <DropdownMenuItem
                      key={t}
                      onClick={() => handleTierSwitch(t)}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-2">
                        <span className={cn("h-2 w-2 rounded-full bg-gradient-to-r inline-block",
                          t === "Silver" ? "from-slate-300 to-slate-500" :
                          t === "Gold"   ? "from-amber-300 to-amber-600" :
                          "from-purple-400 to-indigo-600"
                        )} />
                        {t} Partner
                      </span>
                      {unlocked
                        ? <CheckCircle2 className="h-4 w-4 text-green-500" />
                        : <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                      }
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {role === "Partner" && (
              <span className={cn("hidden md:inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", tierClasses(tier))}>
                <Award className="h-3 w-3" /> {tier}
              </span>
            )}

            {/* Notification Bell with dropdown should be here (already implemented elsewhere) */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-primary-foreground">
                  {initials}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>{userName}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile"><User className="mr-2 h-4 w-4" />Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={(e) => { e.preventDefault(); setLogoutOpen(true); }}>
                  <LogOut className="mr-2 h-4 w-4" />Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      {/* Logout dialog */}
      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to log out?</AlertDialogTitle>
            <AlertDialogDescription>You'll need to sign in again to access your TechNova account.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { setLogoutOpen(false); logout(); navigate({ to: "/login" }); }}>
              Log out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Paywall modal */}
      {paywallTier && (
        <Dialog open={!!paywallTier} onOpenChange={() => setPaywallTier(null)}>
          <DialogContent className="max-w-sm p-0 overflow-hidden">
            {/* Gradient top bar */}
            <div className={cn("h-1.5 w-full bg-gradient-to-r", tierClasses(paywallTier).replace("text-white",""))} />
            <div className="p-6 space-y-4">
              <DialogHeader>
                <div className="flex items-center gap-3 mb-1">
                  <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white", tierClasses(paywallTier).replace("text-white",""))}>
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <DialogTitle className="text-lg">{paywallTier} Partner</DialogTitle>
                    <p className="text-xs text-muted-foreground">Payment required to access</p>
                  </div>
                </div>
                <DialogDescription asChild>
                  <div className="space-y-3 text-left">
                    <p className="text-sm text-muted-foreground">
                      To view as a <span className="font-semibold text-foreground">{paywallTier} Partner</span>, you need to complete your partner application and payment first.
                    </p>
                    <div className="rounded-xl bg-secondary p-3 space-y-1.5">
                      <p className="text-xs font-semibold text-foreground mb-2">{paywallTier} benefits include:</p>
                      {tierBenefits[paywallTier].map((b) => (
                        <div key={b} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
                          {b}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                      <span className="text-xs text-muted-foreground">Revenue commitment</span>
                      <span className="text-sm font-bold">{tierPrice(paywallTier)}/yr</span>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-2 pt-1">
                <Button
                  className="w-full gap-2"
                  onClick={() => {
                    setPaywallTier(null);
                    navigate({ to: "/partner-payment", search: { plan: paywallTier, price: tierPrice(paywallTier) } });
                  }}
                >
                  <Award className="h-4 w-4" />
                  Apply & Pay for {paywallTier}
                </Button>
                <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => {
                  setPaywallTier(null);
                  navigate({ to: "/partner-plan" });
                }}>
                  Compare all plans
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}