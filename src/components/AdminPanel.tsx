import React, { useState } from "react";
import { DownloadItem, DownloadCategory } from "../types";
import { PlusCircle, Trash2, Edit2, BarChart3, Settings, ShieldAlert, Sparkles, FolderOpen, Save, RefreshCw } from "lucide-react";
import { getDashboardStats } from "../db";

interface AdminPanelProps {
  downloads: DownloadItem[];
  onAddDownload: (item: DownloadItem) => void;
  onDeleteDownload: (id: string) => void;
  isAdmin: boolean;
}

export default function AdminPanel({ downloads, onAddDownload, onDeleteDownload, isAdmin }: AdminPanelProps) {
  const [showUploader, setShowUploader] = useState(false);
  const [stats, setStats] = useState({
    totalDownloads: downloads.reduce((sum, d) => sum + d.downloadsCount, 0),
    totalUsers: 1420 + downloads.length,
    totalPosts: 3,
    downloadsByCategory: {} as Record<string, number>,
    downloadsHistoryTrend: [] as Array<{ date: string; count: number }>
  });

  React.useEffect(() => {
    getDashboardStats().then(data => {
      if (data) setStats(data);
    });
  }, [downloads]);

  // New item form fields
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<DownloadCategory>(DownloadCategory.EMULATORS);
  const [thumbnail, setThumbnail] = useState("");
  const [description, setDescription] = useState("");
  const [version, setVersion] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [features, setFeatures] = useState("");
  const [installationGuide, setInstallationGuide] = useState("");

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !downloadUrl) {
      alert("Please complete required upload descriptors.");
      return;
    }

    const payload: DownloadItem = {
      id: "dl-" + Math.random().toString(36).substr(2, 9),
      title,
      category,
      thumbnail: thumbnail || "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
      description,
      version: version || "v1.0 Stable",
      fileSize: fileSize || "50 MB",
      updateDate: new Date().toISOString().split("T")[0],
      downloadUrl,
      downloadsCount: Math.floor(Math.random() * 200 + 10), // start numbers
      rating: 4.8,
      features: features ? features.split(",").map(f => f.trim()) : ["Anti Lag optimized", "Bangladeshi Server Fast link"],
      installationGuide: installationGuide ? installationGuide.split("\n").map(g => g.trim()) : [
        "Unpack and click setup.",
        "Run optimization script.",
        "Restart game and play!"
      ]
    };

    onAddDownload(payload);

    // reset Form
    setTitle("");
    setThumbnail("");
    setDescription("");
    setVersion("");
    setFileSize("");
    setDownloadUrl("");
    setFeatures("");
    setInstallationGuide("");
    setShowUploader(false);
    alert("New custom file indexed into client database!");
  };

  if (!isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <ShieldAlert className="w-16 h-16 text-red-500 mx-auto animate-pulse" />
        <h2 className="text-2xl font-black font-display text-gray-100">Permission Denied</h2>
        <p className="text-gray-300 text-sm">
          You must be an authenticated staff member to inspect administrative logs. Please sign in with your admin credentials.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8" id="admin-panel-root">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-5">
        <div>
          <h2 className="text-[#8B5CF6]xl font-black font-display text-white flex items-center gap-2">
            <Settings className="text-[#7C3AED] w-8 h-8 animate-spin-slow" />
            <span>XP ZUNAYED Admin Engine</span>
          </h2>
          <p className="text-gray-300 text-xs md:text-sm mt-1">
            Manage file directory listings, review server analytics load, and populate platform assets.
          </p>
        </div>

        <button
          onClick={() => setShowUploader(!showUploader)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-103 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Upload New File</span>
        </button>
      </div>

      {/* SVG Analytics panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Total stats */}
        <div className="lg:col-span-1 grid grid-cols-1 gap-4">
          <div className="glass-panel bg-[#111111] p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-16 h-16 bg-red-400/5 rounded-bl-full filter blur" />
            <div className="text-[10px] uppercase font-mono text-red-600 font-bold tracking-widest mb-1">AGGREGATED DOWNLOADS</div>
            <div className="text-4xl font-black font-display text-gray-100 tracking-tight">{stats.totalDownloads.toLocaleString()}</div>
            <p className="text-xs text-gray-300 mt-2">Active package pulls indexed across BD nodes.</p>
          </div>
          <div className="glass-panel bg-[#111111] p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-16 h-16 bg-purple-400/5 rounded-bl-full filter blur" />
            <div className="text-[10px] uppercase font-mono text-purple-400 font-bold tracking-widest mb-1">TOTAL USER MEMBERS</div>
            <div className="text-4xl font-black font-display text-gray-100 tracking-tight">{stats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-gray-300 mt-2">Unique registrars verified inside systems.</p>
          </div>
        </div>

        {/* Downloads over time - Custom SVG Line chart */}
        <div className="lg:col-span-2 glass-panel bg-[#111111] p-5 rounded-2xl border border-white/10 space-y-4 shadow-sm">
          <div className="flex justify-between items-center">
            <h3 className="text-xs uppercase font-mono font-black text-[#7C3AED] tracking-wider">Download Traffic Tweak Logs</h3>
            <span className="text-[10px] bg-[#8B5CF6]/10 border border-[#7C3AED]/20 text-[#7C3AED] px-2 py-0.5 rounded-full font-mono">LIVE FEED</span>
          </div>

          <div className="h-44 w-full relative">
            <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="30" y1="10" x2="480" y2="10" stroke="rgba(124, 58, 237, 0.05)" strokeDasharray="3" />
              <line x1="30" y1="50" x2="480" y2="50" stroke="rgba(124, 58, 237, 0.05)" strokeDasharray="3" />
              <line x1="30" y1="90" x2="480" y2="90" stroke="rgba(124, 58, 237, 0.05)" strokeDasharray="3" />
              <line x1="30" y1="130" x2="480" y2="130" stroke="rgba(124, 58, 237, 0.1)" />

              {/* Glowing Gradient Area */}
              <path
                d="M 30,130 L 30,110 L 105,95 L 180,105 L 255,75 L 330,60 L 405,45 L 480,30 L 480,130 Z"
                fill="url(#chart-glow)"
              />

              {/* Highlight Line */}
              <path
                d="M 30,110 L 105,95 L 180,105 L 255,75 L 330,60 L 405,45 L 480,30"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Coordinates dots */}
              <circle cx="30" cy="110" r="3.5" fill="#7C3AED" />
              <circle cx="105" cy="95" r="3.5" fill="#7C3AED" />
              <circle cx="180" cy="105" r="3.5" fill="#7C3AED" />
              <circle cx="255" cy="75" r="3.5" fill="#7C3AED" />
              <circle cx="330" cy="60" r="3.5" fill="#7C3AED" />
              <circle cx="405" cy="45" r="3.5" fill="#7C3AED" />
              <circle cx="480" cy="30" r="3.5" fill="#7C3AED" className="animate-pulse" />

              {/* Labels */}
              <text x="30" y="145" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">04 June</text>
              <text x="180" y="145" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">06 June</text>
              <text x="330" y="145" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">08 June</text>
              <text x="480" y="145" fill="#7C3AED" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Today</text>
            </svg>
          </div>
        </div>

      </div>

      {/* Upload collapsible panel */}
      {showUploader && (
        <form onSubmit={handleUploadSubmit} className="glass-panel bg-[#111111] p-6 rounded-2xl border border-white/10 text-gray-200 space-y-4 animate-fade-in shadow-sm">
          <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-1.5">
            <PlusCircle className="w-4.5 h-4.5 text-[#7C3AED]" />
            <span>Index New Downloadable Artifact</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">File Title</label>
              <input
                type="text"
                placeholder="e.g., MSI App Player 4.240 optimized"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Resource Category</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              >
                <option value={DownloadCategory.EMULATORS}>Emulators Pack</option>
                <option value={DownloadCategory.BOOST}>Emulator & FPS Booster</option>
                <option value={DownloadCategory.APK}>Free Fire APK Builds</option>
                <option value={DownloadCategory.ISO}>Windows Tweak ISO Library</option>
                <option value={DownloadCategory.YOUTUBE_ASSETS}>YouTube Editor Assets</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Description (Markdown Supported)</label>
              <textarea
                placeholder="Details of what this tweak optimizes. Mention compatible hardware configurations."
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Version Release</label>
              <input
                type="text"
                placeholder="e.g., v5.12 Stable"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Compressed File Size</label>
              <input
                type="text"
                placeholder="e.g., 620 MB or 12 KB"
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Download Source URL (Protected Direct Link)</label>
              <input
                type="url"
                placeholder="https://..."
                required
                value={downloadUrl}
                onChange={(e) => setDownloadUrl(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Features (Comma separated)</label>
              <input
                type="text"
                placeholder="e.g., 120 FPS capped, anti-acceleration, raw key mappings"
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Platform Banner Image URL (Optional)</label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-[10px] font-mono text-gray-300 block mb-1 font-semibold">Installation Guidelines (One step per line)</label>
              <textarea
                placeholder="Step 1: Unpack files&#10;Step 2: Right click setup and run as Admin&#10;Step 3: Apply system restart"
                rows={3}
                value={installationGuide}
                onChange={(e) => setInstallationGuide(e.target.value)}
                className="w-full bg-[#111111] text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#7C3AED] text-gray-100"
              />
            </div>

          </div>

          <div className="flex justify-end gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => setShowUploader(false)}
              className="px-4 py-2 text-xs font-semibold rounded-lg text-gray-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#8B5CF6] hover:bg-purple-500 text-white transition-all cursor-pointer flex items-center gap-1 shadow-sm"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Publish Artifact</span>
            </button>
          </div>
        </form>
      )}

      {/* Directory items manager */}
      <div className="glass-panel bg-[#111111] p-5 md:p-6 rounded-2xl border border-white/10 space-y-4 shadow-sm">
        <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-1.5">
          <FolderOpen className="w-4.5 h-4.5 text-[#7C3AED]" />
          <span>Active Resource Listings Directory ({downloads.length})</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-100 text-gray-300">
            <thead className="bg-[#1A1A1A] text-gray-300 uppercase font-mono tracking-wider text-[10px]">
              <tr>
                <th className="p-3">Index Asset</th>
                <th className="p-3">Category</th>
                <th className="p-3">Version</th>
                <th className="p-3">Downloads Count</th>
                <th className="p-3 text-right">Administrative Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {downloads.map((item) => (
                <tr key={item.id} className="hover:bg-[#1A1A1A] transition-colors">
                  <td className="p-3 font-semibold text-gray-100 truncate max-w-[150px]">{item.title}</td>
                  <td className="p-3 capitalize font-mono text-[#7C3AED] font-semibold">{item.category.replace("_", " ")}</td>
                  <td className="p-3 text-gray-300 font-mono">{item.version}</td>
                  <td className="p-3 text-[#7C3AED] font-bold font-mono">{item.downloadsCount.toLocaleString()}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => {
                        if (confirm("Are you certain you wish to prune this file item?")) {
                          onDeleteDownload(item.id);
                        }
                      }}
                      className="p-1.5 bg-[#EF4444]/10 border border-[#EF4444]/20 text-red-500 rounded-lg hover:bg-red-100 transition-all cursor-pointer inline-flex items-center gap-1.5 text-[10px] font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>PRUNE</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
