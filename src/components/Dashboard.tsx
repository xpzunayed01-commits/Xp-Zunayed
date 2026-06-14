import React, { useState } from "react";
import { User, SensitivityConfig, CommunityPost } from "../types";
import { updateProfile, getDownloadHistory, getSavedPostsForUser } from "../db";
import { UserCircle, Shield, History, Bookmark, Check, Save, User as UserIcon, Bell, Sparkles, Pin } from "lucide-react";

interface DashboardProps {
  currentUser: User | null;
  onUpdateUser: (userData: User) => void;
  isAdmin: boolean;
  onOpenPost: (postId: string) => void;
}

export default function Dashboard({ currentUser, onUpdateUser, isAdmin, onOpenPost }: DashboardProps) {
  const [username, setUsername] = useState(currentUser?.username || "Gamer_Boy");
  const [bio, setBio] = useState(currentUser?.bio || "Let's drag some one tap headshots!");
  const [activeAvatar, setActiveAvatar] = useState(currentUser?.avatarUrl || "https://api.dicebear.com/7.x/pixel-art/svg?seed=ProGamer");
  const [isUpdating, setIsUpdating] = useState(false);

  // Avatar presets
  const avatarPresets = [
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=ProGamer",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=GamerSiam",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=Zunayed",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=Joygaming",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=Nisha",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=ShadowFF"
  ];

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    setIsUpdating(true);

    const updated = await updateProfile(currentUser.uid, {
      username,
      bio,
      avatarUrl: activeAvatar
    });

    if (updated) {
      onUpdateUser(updated);
      alert("Custom profile directory updated inside persistent storage!");
    }
    setIsUpdating(false);
  };

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <UserIcon className="w-16 h-16 text-[#7C3AED] mx-auto" />
        <h2 className="text-xl font-bold text-gray-100 font-display">Dashboard Locked</h2>
        <p className="text-gray-300 text-sm">Please sign in from the button in the header first to configure profiles.</p>
      </div>
    );
  }

  const downloadHistory = getDownloadHistory();
  const [savedPosts, setSavedPosts] = useState<CommunityPost[]>([]);

  React.useEffect(() => {
    if (currentUser) {
      getSavedPostsForUser(currentUser.uid).then(setSavedPosts);
    }
  }, [currentUser]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8" id="user-dashboard-wrapper animate-fade-in">
      
      {/* Upper Account Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 bg-[#111111] shadow-sm flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5CF6]/100/5 rounded-bl-full filter blur-xl" />
        
        <img 
          src={currentUser.avatarUrl} 
          alt="User Profile" 
          className="w-20 h-20 rounded-full border-2 border-[#7C3AED] p-0.5 bg-[#1A1A1A] shrink-0 object-cover shadow-sm"
        />

        <div className="text-center md:text-left space-y-1.5 flex-1 relative z-10">
          <div className="text-xs font-mono font-bold text-[#7C3AED] uppercase tracking-widest flex items-center justify-center md:justify-start gap-1">
            <span>Verified Gamer Account</span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
          </div>
          <h2 className="text-2xl font-black font-display text-white">{currentUser.username}</h2>
          <p className="text-xs text-gray-300 italic max-w-md">{currentUser.bio || "No custom bio loaded."}</p>
          <div className="pt-1 flex flex-wrap justify-center md:justify-start gap-2 text-[10px] font-mono text-gray-400">
            <span className="px-2 py-0.5 rounded bg-[#1A1A1A] border border-white/10">UID: {currentUser.uid}</span>
            <span className="px-2 py-0.5 rounded bg-[#1A1A1A] border border-white/10">EMAIL: {currentUser.email}</span>
            {isAdmin && <span className="px-2 py-0.5 rounded bg-[#EF4444]/10 border border-[#EF4444]/20 text-red-600 font-bold uppercase">🛡️ VERIFIED ADMIN STAFF</span>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Side: Profile Edit Form */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-[#111111] shadow-sm space-y-4 text-gray-200 animate-fade-in">
            <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-1.5">
              <UserCircle className="w-4.5 h-4.5 text-[#7C3AED]" />
              <span>Configure Gamer Details</span>
            </h3>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-gray-300 font-bold">Display Nickname</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-gray-300 font-bold">Gamer Biography Slogan</label>
                <textarea
                  placeholder="I am a professional drag shot specialist..."
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
                />
              </div>

              {/* Avatar preselection items mapping */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono text-[#7C3AED] block font-bold">Choose Gaming Avatar</label>
                <div className="grid grid-cols-6 gap-2">
                  {avatarPresets.map((avatar) => (
                    <div
                      key={avatar}
                      onClick={() => setActiveAvatar(avatar)}
                      className={`relative rounded-xl border p-1 bg-[#1A1A1A] cursor-pointer overflow-hidden transition-all ${
                        activeAvatar === avatar
                          ? "border-[#7C3AED] ring-2 ring-purple-100 scale-103 shadow-sm"
                          : "border-white/10 hover:border-white/10"
                      }`}
                    >
                      <img src={avatar} alt="Preset Options" className="w-full h-auto object-cover" />
                      {activeAvatar === avatar && (
                        <div className="absolute inset-0 bg-[#8B5CF6]/10 flex items-center justify-center">
                          <Check className="w-5 h-5 text-white bg-[#8B5CF6] rounded-full p-0.5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="w-full py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-purple-500 text-white font-bold text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>SAVE DETAILS</span>
              </button>
            </form>
          </div>

          {/* Bookmarked / Saved resources list */}
          <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-[#111111] shadow-sm space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-1.5">
              <Bookmark className="w-4.5 h-4.5 text-[#7C3AED]" />
              <span>My Saved Bookmarks ({savedPosts.length})</span>
            </h3>

            {savedPosts.length === 0 ? (
              <div className="text-center py-6 text-gray-400 text-xs font-mono">
                No bookmarked resources saved yet. Bookmarks on community logs will sync here!
              </div>
            ) : (
              <div className="space-y-3">
                {savedPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => onOpenPost(post.id)}
                    className="p-3 bg-[#1A1A1A] hover:bg-[#8B5CF6]/10 border border-white/10 rounded-xl flex items-center justify-between gap-4 cursor-pointer transition-colors group"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-gray-100 group-hover:text-[#7C3AED] transition-colors uppercase tracking-tight">
                        {post.title}
                      </h4>
                      <p className="text-[10px] text-gray-300 truncate max-w-sm mt-0.5">{post.content}</p>
                    </div>
                    {post.isPinned && <Pin className="w-3.5 h-3.5 text-[#7C3AED] rotate-45 shrink-0" />}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Download histories and Notifications */}
        <div className="space-y-6 animate-fade-in">
          
          {/* Download triggers in session */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#111111] shadow-sm space-y-4 text-gray-200">
            <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-1.5">
              <History className="w-4.5 h-4.5 text-[#7C3AED]" />
              <span>Download Logs</span>
            </h3>

            {downloadHistory.length === 0 ? (
              <div className="text-center py-6 text-gray-400 text-xs font-mono">
                No downloads logs recorded for this sessions.
              </div>
            ) : (
              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                {downloadHistory.map((hist) => (
                  <div key={hist.id} className="p-2.5 border border-white/10 bg-[#1A1A1A] rounded-lg text-gray-200">
                    <div className="text-xs font-medium truncate">{hist.name}</div>
                    <div className="text-[9px] text-gray-400 font-mono mt-0.5">
                      {new Date(hist.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Static Notification center matching the brand */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#111111] shadow-sm space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-widest text-purple-400 font-bold border-b border-white/10 pb-2 flex items-center gap-1.5">
              <Bell className="w-4.5 h-4.5 text-[#7C3AED] animate-bounce" />
              <span>Gamer Alerts</span>
            </h3>

            <div className="space-y-3">
              {[
                { title: "BS 5.12 Special Build is LIVE! 🎮", body: "Our tailored drag headshot edition of BlueStacks is listed in files.", label: "Release", color: "text-emerald-700 bg-[#10B981]/10 border-[#10B981]/20" },
                { title: "Registry Tweaks Updated v3.1 🚀", body: "XP Zunayed custom reg files are refreshed for Windows security patches.", label: "Patch", color: "text-blue-700 bg-[#3B82F6]/10 border-[#3B82F6]/20" },
                { title: "Support Community Feed 🎯", body: "We published a welcome notice for new players. Read and reply!", label: "Notice", color: "text-purple-400 bg-[#8B5CF6]/10 border-[#8B5CF6]/20" }
              ].map((notif, index) => (
                <div key={index} className="p-3 bg-slate-55 rounded-xl border border-white/10 bg-[#1A1A1A] space-y-1.5 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-gray-100 leading-tight">{notif.title}</span>
                    <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border inline-block shrink-0 ${notif.color}`}>{notif.label}</span>
                  </div>
                  <p className="text-[10px] text-gray-300 leading-normal font-sans">{notif.body}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
