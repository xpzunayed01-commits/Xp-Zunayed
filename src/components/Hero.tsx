import React from "react";
import { Search, ChevronRight, Download, Zap, Users } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
  onExploreCommunity: () => void;
  onGenerateSensitivity: () => void;
}

export default function Hero({ onExplore, onExploreCommunity, onGenerateSensitivity }: HeroProps) {
  return (
    <section className="relative min-h-[75vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-[#050505]" id="main-hero-section">
      
      <div className="max-w-3xl mx-auto space-y-10 z-10 pt-24 animate-slide-up w-full">
        
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-display tracking-tight text-white leading-[1.1]">
            Faster emulation.<br/>Better gaming.
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto font-sans leading-relaxed">
            Download verified Free Fire APKs, optimized emulator configurations, and premium YouTube assets. Lightweight, fast, and completely free.
          </p>
        </div>

        {/* Ultra Minimalist Search Bar */}
        <div className="max-w-xl mx-auto w-full pt-2">
          <div 
            onClick={() => window.dispatchEvent(new Event('open-spotlight'))}
            className="w-full flex items-center bg-[#111] hover:bg-[#151515] border border-white/10 hover:border-white/20 transition-all rounded-xl p-3 shadow-lg cursor-text"
          >
            <Search className="w-5 h-5 text-gray-500 ml-2" />
            <div className="flex-1 text-left px-4 text-gray-400 font-sans text-lg">
              Search resources...
            </div>
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-md border border-white/5 text-xs text-gray-500 font-medium">
              Ctrl K
            </div>
          </div>
        </div>

        {/* Minimal Action Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            onClick={onExplore}
            className="px-6 py-3 rounded-xl bg-[#F43F5E] hover:bg-[#E11D48] text-white font-medium transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Download className="w-4.5 h-4.5" />
            <span>Download resources</span>
          </button>
          <button
            onClick={onExploreCommunity}
            className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all flex items-center justify-center gap-2"
          >
            <Users className="w-4.5 h-4.5 text-gray-400" />
            <span>Community</span>
          </button>
        </div>

        {/* Clean minimal feature list instead of bulky stats */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-10 text-sm text-gray-400 font-medium">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-gray-500" />
            <span>Zero latency</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/20"></div>
          <div className="flex items-center gap-2">
            <Download className="w-4 h-4 text-gray-500" />
            <span>Direct original links</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/20"></div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-500" />
            <span>142k+ active users</span>
          </div>
        </div>

      </div>

    </section>
  );
}
