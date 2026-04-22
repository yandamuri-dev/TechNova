import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Home, User, Users, BookOpen, Network, Calendar, MessageSquare,
  Handshake, Award, BarChart3, Megaphone, Shield, Bell, Search, Menu, LogOut, Settings, X,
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

export function AppLayout({ children }: { children: ReactNode }) {
  const { role, setRole, tier, setTier } = useRole();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const userName = user?.name ?? "Alex Morgan";
  const initials = userName.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const nav = [
    ...baseNav,
    ...(role === "Partner" || role === "Admin" ? partnerNav : []),
    ...(role === "Admin" ? adminNav : []),
  ];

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
      {role === "Partner" && (
        <div className="border-t border-sidebar-border p-4">
          <div className="text-xs text-muted-foreground mb-2">Partner Tier</div>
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
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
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
                  Viewing as: <span className="ml-1 font-semibold">{role}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Switch role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(["Member", "Partner", "Admin"] as Role[]).map((r) => (
                  <DropdownMenuItem key={r} onClick={() => setRole(r)}>
                    {r}
                  </DropdownMenuItem>
                ))}
                {role === "Partner" && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Partner tier</DropdownMenuLabel>
                    {(["Silver", "Gold", "Platinum"] as PartnerTier[]).map((t) => (
                      <DropdownMenuItem key={t} onClick={() => setTier(t)}>
                        {t}
                      </DropdownMenuItem>
                    ))}
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {role === "Partner" && (
              <span className={cn("hidden md:inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", tierClasses(tier))}>
                <Award className="h-3 w-3" /> {tier}
              </span>
            )}

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -right-0.5 -top-0.5 h-4 min-w-4 rounded-full bg-destructive px-1 text-[10px] text-destructive-foreground">
                7
              </Badge>
            </Button>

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

      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to log out?</AlertDialogTitle>
            <AlertDialogDescription>
              You'll need to sign in again to access your TechNova account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setLogoutOpen(false);
                logout();
                navigate({ to: "/login" });
              }}
            >
              Log out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}