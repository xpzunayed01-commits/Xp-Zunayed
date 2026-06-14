import React from "react";
import { Home, Grid, Users, User as UserIcon } from "lucide-react";

interface MobileNavProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function MobileNav({ currentTab, setTab }: MobileNavProps) {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "emulators", label: "Files", icon: Grid },
    { id: "community", label: "Community", icon: Users },
    { id: "dashboard", label: "Profile", icon: UserIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#0A0A0A]/90 backdrop-blur-xl border-t border-white/10 pb-safe pt-2 px-6 shadow-2xl flex items-center justify-between">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => setTab(tab.id)}
            className={`flex flex-col items-center justify-center py-2 px-4 gap-1 transition-colors ${
              isActive ? "text-[#F43F5E]" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? "opacity-100" : "opacity-80"}`} />
            <span className={`text-[10px] font-medium tracking-wide mt-1 ${isActive ? "text-white" : ""}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
