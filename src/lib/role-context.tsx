import { createContext, useContext, useState, type ReactNode } from "react";

export type Role = "Member" | "Partner" | "Admin";
export type PartnerTier = "Silver" | "Gold" | "Platinum";

export type PurchasedPlan = {
  tier: PartnerTier;
  purchasedAt: string;   // ISO date string
  price: string;
  status: "active" | "refund_initiated" | "refunded";
  orderId: string;
};

type RoleContextType = {
  role: Role;
  setRole: (r: Role) => void;
  tier: PartnerTier;
  setTier: (t: PartnerTier) => void;
  unlockedTiers: PartnerTier[];
  unlockTier: (t: PartnerTier) => void;
  purchasedPlans: PurchasedPlan[];
  addPurchase: (plan: PurchasedPlan) => void;
  initiateRefund: (orderId: string) => void;
};

const RoleContext = createContext<RoleContextType | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("Member");
  const [tier, setTier] = useState<PartnerTier>("Gold");
  const [unlockedTiers, setUnlockedTiers] = useState<PartnerTier[]>([]);
  const [purchasedPlans, setPurchasedPlans] = useState<PurchasedPlan[]>([]);

  const unlockTier = (t: PartnerTier) => {
    setUnlockedTiers((prev) => prev.includes(t) ? prev : [...prev, t]);
  };

  const addPurchase = (plan: PurchasedPlan) => {
    setPurchasedPlans((prev) => [...prev.filter(p => p.tier !== plan.tier), plan]);
    setUnlockedTiers((prev) => prev.includes(plan.tier) ? prev : [...prev, plan.tier]);
  };

  const initiateRefund = (orderId: string) => {
    setPurchasedPlans((prev) =>
      prev.map((p) => p.orderId === orderId ? { ...p, status: "refund_initiated" } : p)
    );
    // Remove from unlocked after refund
    const plan = purchasedPlans.find(p => p.orderId === orderId);
    if (plan) {
      setUnlockedTiers((prev) => prev.filter(t => t !== plan.tier));
      setRole("Member");
    }
  };

  return (
    <RoleContext.Provider value={{ role, setRole, tier, setTier, unlockedTiers, unlockTier, purchasedPlans, addPurchase, initiateRefund }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}