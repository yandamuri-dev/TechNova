import { createContext, useContext, useState, type ReactNode } from "react";

type GroupsContextType = {
  joinedGroups: string[];
  toggleGroup: (name: string) => void;
  isJoined: (name: string) => boolean;
};

const GroupsContext = createContext<GroupsContextType | null>(null);

export function GroupsProvider({ children }: { children: ReactNode }) {
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);

  const toggleGroup = (name: string) => {
    setJoinedGroups((prev) =>
      prev.includes(name) ? prev.filter((g) => g !== name) : [...prev, name]
    );
  };

  const isJoined = (name: string) => joinedGroups.includes(name);

  return (
    <GroupsContext.Provider value={{ joinedGroups, toggleGroup, isJoined }}>
      {children}
    </GroupsContext.Provider>
  );
}

export function useGroups() {
  const ctx = useContext(GroupsContext);
  if (!ctx) throw new Error("useGroups must be used within GroupsProvider");
  return ctx;
}