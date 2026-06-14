import React, { useState, useEffect } from "react";
import { DownloadItem, DownloadCategory, User } from "./types";
import { getDownloads } from "./db";
import { 
  Download, FileBox, CheckCircle, ArrowRight, Search, Menu, X, LogIn
} from "lucide-react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import CommunityFeed from "./components/CommunityFeed";
import AdminPanel from "./components/AdminPanel";
import Dashboard from "./components/Dashboard";
import MobileNav from "./components/MobileNav";

export default function App() {
  const [currentTab, setTab] = useState<string>("home");
  const [selectedDownloadId, setSelectedDownloadId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);

  // Auth States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [authEmail, setAuthEmail] = useState("xpzunayed01@gmail.com");
  const [authUsername, setAuthUsername] = useState("SuperAdmin");

  // Spotlight search hook
  const [showSpotlight, setShowSpotlight] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleOpenSpotlight = () => {
      setShowSpotlight(true);
      setTimeout(() => document.getElementById("spotlight-input")?.focus(), 100);
    };
    const handleCloseSpotlight = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSpotlight(false);
    };
    const handleOpenAuth = () => {
      setShowAuthModal(true);
    };

    window.addEventListener("open-spotlight", handleOpenSpotlight);
    window.addEventListener("keydown", handleCloseSpotlight);
    window.addEventListener("open-auth-modal", handleOpenAuth);

    return () => {
      window.removeEventListener("open-spotlight", handleOpenSpotlight);
      window.removeEventListener("keydown", handleCloseSpotlight);
      window.removeEventListener("open-auth-modal", handleOpenAuth);
    };
  }, []);

  const [posts, setPosts] = useState<CommunityPost[]>([]);

  useEffect(() => {
    getDownloads().then(setDownloads).catch((err) => {
      console.error("Error loading downloads: ", err);
    });
    
    // Attempt to load current user from DB instead of fake local source
    import("./db").then(({ getCurrentUser, auth, getPosts }) => {
      const u = getCurrentUser();
      if (u) setCurrentUser(u);
      
      import("firebase/auth").then(({ onAuthStateChanged }) => {
        onAuthStateChanged(auth, (firebaseUser) => {
          if (!firebaseUser) setCurrentUser(null);
          // Refresh posts when auth changes because the posts collection requires `isSignedIn()`
          if (firebaseUser) {
            getPosts().then(setPosts).catch((err) => console.error("Error loading posts: ", err));
          } else {
            setPosts([]); // Clear posts since unauthenticated users cannot read them
          }
        });
      });
    }).catch(console.error);
  }, []);

  const isUserAdmin = (user: User | null) => {
    return user?.email === "xpzunayed01@gmail.com" || user?.email === "admin_zunayed@gmail.com";
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { signInWithDemoEmail } = await import("./db");
      const user = await signInWithDemoEmail(authEmail, authUsername);
      setCurrentUser(user);
      setShowAuthModal(false);
    } catch (err) {
      console.error("Auth submit failed:", err);
      // Fallback
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const { signInWithGoogle } = await import("./db");
      const user = await signInWithGoogle();
      setCurrentUser(user);
      setShowAuthModal(false);
    } catch (err) {
      console.error("Google Auth execution failed:", err);
    }
  };

  const handleLogout = async () => {
    try {
      const { saveCurrentUser } = await import("./db");
      await saveCurrentUser(null); // This signs out of Firebase
      setCurrentUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleAddDownload = (item: DownloadItem) => {
    setDownloads([item, ...downloads]);
  };
  
  const handleDeleteDownload = (id: string) => {
    setDownloads(downloads.filter(d => d.id !== id));
  };

  const getItemsByCategory = (category: DownloadCategory) => 
    downloads.filter(d => d.category === category);

  const bestEmulators = getItemsByCategory(DownloadCategory.EMULATORS).slice(0, 3);
  const activeDetailItem = downloads.find(d => d.id === selectedDownloadId);

  // Grouped generic card component (Opera SaaS minimal style)
  const renderMinimalCard = (item: DownloadItem) => (
    <div 
      key={item.id} 
      className="glass-panel p-5 cursor-pointer flex flex-col gap-3 h-full"
      onClick={() => {
        setSelectedDownloadId(item.id);
        window.scrollTo(0, 0);
        setTab("detail");
      }}
    >
      <div className="w-full aspect-[16/9] rounded-lg overflow-hidden bg-[#1A1A1A] relative border border-white/5">
        <img 
          src={item.thumbnail} 
          alt={item.title} 
          className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
          loading="lazy" 
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 text-[10px] text-white font-medium">
          {item.fileSize}
        </div>
      </div>
      
      <div className="flex-1 mt-2">
        <h3 className="text-base font-semibold text-gray-100 leading-tight mb-1">{item.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
      </div>
      
      <div className="flex items-center justify-between text-xs text-gray-500 font-medium pt-3 border-t border-white/5 mt-2">
        <div className="flex items-center gap-1.5">
          <Download className="w-3.5 h-3.5" />
          <span>{item.downloadsCount.toLocaleString()}</span>
        </div>
        <span>{item.version}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-[#F8F8F8] font-sans selection:bg-[#F43F5E]/30 selection:text-white">
      
      <Header 
        currentUser={currentUser} 
        onNavigate={(tab) => {
          setTab(tab);
          setSelectedDownloadId(null);
          window.scrollTo(0, 0);
        }}
        currentTab={currentTab}
      />

      <MobileNav 
        currentTab={currentTab}
        setTab={(tab) => {
          setTab(tab);
          setSelectedDownloadId(null);
          window.scrollTo(0, 0);
        }}
      />

      {/* Main Container viewport */}
      <main className={`pb-24 ${currentTab === "home" ? "" : "pt-24 lg:pt-[100px]"}`}>

        {/* 1. HOME SCREEN */}
        {currentTab === "home" && (
          <div className="space-y-20 pb-20">
            <Hero 
              onExplore={() => setTab("emulators")}
              onExploreCommunity={() => setTab("community")}
              onGenerateSensitivity={() => setTab("emulators")}
            />

            <div className="max-w-[1200px] mx-auto px-6 space-y-20">
              
              {/* Popular Emulators Row */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Best Emulators</h2>
                    <p className="text-sm text-gray-400 mt-1">Lightweight Android emulators tailored for Free Fire</p>
                  </div>
                  <button 
                    onClick={() => setTab("emulators")}
                    className="text-sm text-[#F43F5E] hover:text-[#E11D48] font-medium transition-colors hidden sm:block"
                  >
                    View all
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bestEmulators.map(item => renderMinimalCard(item))}
                </div>
              </section>

              {/* Tools & Boosters */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">System Boosters</h2>
                    <p className="text-sm text-gray-400 mt-1">Registry tweaks and FPS unlockers</p>
                  </div>
                  <button 
                    onClick={() => setTab("boost")}
                    className="text-sm text-[#F43F5E] hover:text-[#E11D48] font-medium transition-colors hidden sm:block"
                  >
                    View all
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getItemsByCategory(DownloadCategory.BOOST).slice(0, 3).map(item => renderMinimalCard(item))}
                </div>
              </section>

              {/* YouTube Assets */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Creator Assets</h2>
                    <p className="text-sm text-gray-400 mt-1">Overlays, thumbnails, and editor packs</p>
                  </div>
                  <button 
                    onClick={() => setTab("youtube_assets")}
                    className="text-sm text-[#F43F5E] hover:text-[#E11D48] font-medium transition-colors hidden sm:block"
                  >
                    View all
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getItemsByCategory(DownloadCategory.YOUTUBE_ASSETS).slice(0, 3).map(item => renderMinimalCard(item))}
                </div>
              </section>
              
            </div>
          </div>
        )}

        {/* Categories Dynamic Listing */}
        {["emulators", "boost", "apk", "iso", "youtube_assets"].includes(currentTab) && !selectedDownloadId && (
          <div className="max-w-[1200px] mx-auto px-6 space-y-8 animate-fade-in">
            <div className="border-b border-white/10 pb-6 mb-6">
              <h2 className="text-3xl font-bold text-white capitalize tracking-tight">
                {currentTab.replace("_", " ")} Directory
              </h2>
              <p className="text-base text-gray-400 mt-2">
                Browse our verified, safe, and direct download links.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {getItemsByCategory(currentTab as DownloadCategory).length > 0 ? (
                getItemsByCategory(currentTab as DownloadCategory).map(item => renderMinimalCard(item))
              ) : (
                <div className="col-span-full py-20 text-center text-gray-500">
                  <div className="inline-flex w-12 h-12 rounded-full bg-white/5 items-center justify-center mb-4">
                    <FileBox className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-sm font-medium">No files available in this section currently.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DETAIL VIEW MODULE */}
        {currentTab === "detail" && activeDetailItem && (
          <div className="max-w-4xl mx-auto px-6 py-4 animate-slide-up">
            <button 
              onClick={() => {
                setTab(activeDetailItem.category);
                setSelectedDownloadId(null);
              }}
              className="mb-8 text-sm text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span>Back to Directory</span>
            </button>

            <div className="glass-panel p-8 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5">
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#1A1A1A]">
                    <img 
                      src={activeDetailItem.thumbnail} 
                      alt={activeDetailItem.title} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
                
                <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
                  <div>
                    <div className="inline-block px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-gray-400 uppercase tracking-widest mb-4">
                      {activeDetailItem.category.replace("_", " ")}
                    </div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">{activeDetailItem.title}</h1>
                    <p className="text-gray-400 mt-3 leading-relaxed text-sm">{activeDetailItem.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10">
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium">Version</span>
                      <span className="text-sm text-white font-medium">{activeDetailItem.version}</span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium">Size</span>
                      <span className="text-sm text-white font-medium">{activeDetailItem.fileSize}</span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium">Updated</span>
                      <span className="text-sm text-white font-medium">{activeDetailItem.updateDate}</span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium">Downloads</span>
                      <span className="text-sm text-white font-medium">{activeDetailItem.downloadsCount.toLocaleString()}</span>
                    </div>
                  </div>

                  <a 
                    href={activeDetailItem.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full py-4 rounded-xl bg-[#F43F5E] hover:bg-[#E11D48] text-white font-medium text-sm transition-all items-center justify-center gap-2 shadow-lg"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Resource</span>
                  </a>
                </div>
              </div>

              {activeDetailItem.features && activeDetailItem.features.length > 0 && (
                <div className="mt-10 pt-8 border-t border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">Included Features</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDetailItem.features.map((feat, i) => (
                      <li key={i} className="flex gap-3 text-sm text-gray-300 items-start">
                        <CheckCircle className="w-4 h-4 text-[#F43F5E] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Routing for sub-components (Community, Dashboard, Admin) */}
        {currentTab === "community" && (
          <CommunityFeed 
            currentUser={currentUser}
            posts={posts} 
            onRefreshPosts={async () => {
              const { getPosts } = await import('./db');
              const refreshed = await getPosts();
              setPosts(refreshed);
            }} 
            onDeletePost={(id) => {
              setPosts(posts.filter(p => p.id !== id));
            }}
            onTogglePin={(id) => {
              setPosts(posts.map(p => p.id === id ? { ...p, isPinned: !p.isPinned } : p));
            }}
            isAdmin={isUserAdmin(currentUser)}
            onAddPost={(p) => {
              setPosts([p, ...posts]);
            }}
          />
        )}
        
        {currentTab === "dashboard" && (
          <Dashboard 
            currentUser={currentUser}
            onUpdateUser={(usr) => setCurrentUser(usr)}
            isAdmin={isUserAdmin(currentUser)}
            onOpenPost={(pid) => {}}
          />
        )}

        {currentTab === "admin" && (
          <AdminPanel 
            downloads={downloads}
            onAddDownload={handleAddDownload}
            onDeleteDownload={handleDeleteDownload}
            isAdmin={isUserAdmin(currentUser)}
          />
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#050505] py-12 text-center text-sm text-gray-500 pb-28 lg:pb-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center gap-5">
          <div className="flex flex-col items-center gap-4">
            <img 
              src="https://i.postimg.cc/kXd3W0Rw/download-Photoroom.png" 
              alt="XP ZUNAYED Logo" 
              className="h-6 md:h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300"
            />
            <div className="font-display font-bold text-white tracking-tight">© 2026</div>
          </div>
          <div className="text-xs text-gray-600 flex items-center justify-center gap-4 pt-2">
            <span className="hover:text-gray-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer transition-colors" onClick={() => setTab("admin")}>Admin Console</span>
          </div>
        </div>
      </footer>

      {/* Search Spotlight / Command K Modal */}
      {showSpotlight && (
        <div className="fixed inset-0 bg-[#050505]/80 backdrop-blur-sm z-[100] flex items-start justify-center pt-[15vh] px-4 animate-fade-in">
          <div 
            className="absolute inset-0"
            onClick={() => setShowSpotlight(false)}
          ></div>
          <div className="w-full max-w-2xl bg-[#111111] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden relative z-10 animate-slide-up flex flex-col">
            <div className="flex items-center px-4 py-4 border-b border-white/5">
              <Search className="w-5 h-5 text-gray-500" />
              <input
                id="spotlight-input"
                type="text"
                placeholder="Search emulators, APKs, assets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-white text-lg px-4 placeholder:text-gray-600"
              />
              <div className="text-[10px] text-gray-500 border border-white/10 px-2 py-1 rounded bg-white/5 font-medium uppercase tracking-wider">Esc</div>
            </div>
            
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchQuery.trim().length > 1 ? (
                downloads.filter(item => 
                  item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.description.toLowerCase().includes(searchQuery.toLowerCase())
                ).map(result => (
                  <div 
                    key={result.id}
                    onClick={() => {
                      setSelectedDownloadId(result.id);
                      setTab("detail");
                      setShowSpotlight(false);
                      setSearchQuery("");
                    }}
                    className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-lg cursor-pointer transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-md bg-[#1A1A1A] border border-white/10 overflow-hidden shrink-0">
                      <img src={result.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:opacity-100" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{result.title}</div>
                      <div className="text-xs text-gray-500 capitalize">{result.category.replace("_", " ")}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-gray-600 text-sm">
                  Start typing to search the entire platform instantly.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-[#050505]/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0" onClick={() => setShowAuthModal(false)}></div>
          <div className="w-full max-w-sm glass-panel p-8 relative z-10 animate-scale-in">
            <h3 className="text-xl font-bold text-white mb-2 text-center">
              {isRegisterMode ? "Create Account" : "Welcome Back"}
            </h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              Connect to bookmark and participate in the community.
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-[#1A1A1A] text-sm p-3.5 rounded-lg border border-white/10 focus:outline-none focus:border-[#F43F5E] text-white transition-colors placeholder:text-gray-600"
                />
              </div>

              {isRegisterMode && (
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Username"
                    value={authUsername}
                    onChange={(e) => setAuthUsername(e.target.value)}
                    className="w-full bg-[#1A1A1A] text-sm p-3.5 rounded-lg border border-white/10 focus:outline-none focus:border-[#F43F5E] text-white transition-colors placeholder:text-gray-600"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#F43F5E] hover:bg-[#E11D48] text-white font-medium transition-colors shadow-md cursor-pointer"
              >
                {isRegisterMode ? "Sign Up" : "Sign In"}
              </button>
            </form>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-white/10"></div>
              <div className="text-xs tracking-wider text-gray-600 uppercase font-medium">Or</div>
              <div className="flex-1 h-px bg-white/10"></div>
            </div>

            <button
              onClick={handleGoogleSignIn}
              className="w-full py-3.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.48 15 .5 12 .5 7.35.5 3.39 3.08 1.48 6.88l3.96 3.07C6.38 7.21 8.92 5.04 12 5.04z" />
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                <path fill="#FBBC05" d="M5.44 14.32a6.83 6.83 0 010-4.64v-3H1.48a11.3 11.3 0 000 10.64l3.96-3z" />
                <path fill="#34A853" d="M12 23.5c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96l-3.96 3C3.39 20.92 7.35 23.5 12 23.5z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="text-center mt-6">
              <button
                onClick={() => setIsRegisterMode(!isRegisterMode)}
                className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                {isRegisterMode ? "Already have an account? Sign in" : "New here? Detail an account"}
              </button>
            </div>
            
            {/* Close button */}
            <div className="text-center mt-4 border-t border-white/5 pt-4">
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-xs text-gray-500 hover:text-gray-300 font-medium cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
