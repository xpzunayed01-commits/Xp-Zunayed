import React, { useState, useEffect } from "react";
import { User } from "../types";
import { Search, LogIn, LayoutDashboard, Menu, X } from "lucide-react";

interface HeaderProps {
  currentUser: User | null;
  onNavigate: (tab: string) => void;
  currentTab: string;
}

export default function Header({ currentUser, onNavigate, currentTab }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "emulators", label: "Emulators" },
    { id: "boost", label: "Boost" },
    { id: "apk", label: "APKs" },
    { id: "iso", label: "Windows" },
    { id: "youtube_assets", label: "Assets" },
    { id: "community", label: "Community" }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate("home")}
            className="flex items-center cursor-pointer group"
          >
            <img 
              src="https://i.postimg.cc/kXd3W0Rw/download-Photoroom.png" 
              alt="XP ZUNAYED" 
              className="h-6 md:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-[#111111] border border-white/5 rounded-full px-2 py-1 shadow-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  currentTab === item.id 
                    ? "bg-white/10 text-white" 
                    : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.dispatchEvent(new Event('open-spotlight'))}
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            
            {currentUser ? (
              <div 
                className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1 pr-3 rounded-full transition-colors border border-transparent hover:border-white/5"
                onClick={() => onNavigate("dashboard")}
              >
                <img 
                  src={currentUser.avatarUrl} 
                  alt="Avatar" 
                  className="w-8 h-8 rounded-full border border-white/10 object-cover"
                />
                <span className="text-sm font-medium text-gray-300 hidden sm:block">
                  {currentUser.username}
                </span>
              </div>
            ) : (
              <button 
                onClick={() => window.dispatchEvent(new Event('open-auth-modal'))}
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-100 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button 
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050505] pt-24 px-6 lg:hidden flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`text-left px-6 py-4 rounded-xl text-lg font-medium transition-colors ${
                currentTab === item.id 
                  ? "bg-white/10 text-white" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
          {!currentUser && (
            <button 
              onClick={() => {
                window.dispatchEvent(new Event('open-auth-modal'));
                setMobileMenuOpen(false);
              }}
              className="mt-4 mx-6 px-6 py-4 rounded-xl bg-white text-black font-semibold text-lg flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
