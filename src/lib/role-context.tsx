import { createContext, useContext, useState, type ReactNode } from "react";

export type Role = "Member" | "Partner" | "Admin";
export type PartnerTier = "Silver" | "Gold" | "Platinum";

type RoleContextType = {
  role: Role;
  setRole: (r: Role) => void;
  tier: PartnerTier;
  setTier: (t: PartnerTier) => void;
};

const RoleContext = createContext<RoleContextType | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("Member");
  const [tier, setTier] = useState<PartnerTier>("Gold");
  return (
    <RoleContext.Provider value={{ role, setRole, tier, setTier }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}