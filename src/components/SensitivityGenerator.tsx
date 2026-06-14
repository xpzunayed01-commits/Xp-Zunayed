import React, { useState } from "react";
import { Sparkles, Cpu, MousePointer, ShieldCheck, Zap, Laptop, ArrowRight, RotateCcw, AlertCircle, RefreshCw } from "lucide-react";
import { SensitivityQuery, SensitivityConfig, User } from "../types";

interface SensitivityGeneratorProps {
  currentUser: User | null;
  onSaveConfig?: (config: SensitivityConfig) => void;
}

export default function SensitivityGenerator({ currentUser, onSaveConfig }: SensitivityGeneratorProps) {
  const [query, setQuery] = useState<SensitivityQuery>({
    deviceType: "PC",
    pcSpecs: "Medium-end",
    emulatorVersion: "BlueStacks 5.12 (Aura)",
    mouseDpi: "800",
    gamingStyle: "Drag Headshot"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [config, setConfig] = useState<SensitivityConfig | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Contacting AI Gaming Engine...",
    "Scanning emulator configuration models...",
    "Calculating X & Y axis drag sensitivities...",
    "Mapping RAM and CPU thread allocations...",
    "Compiling final Bengali optimization guidelines..."
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setConfig(null);
    setLoadingStep(0);

    // Increment loading message step periodically
    const interval = setInterval(() => {
      setLoadingStep(prev => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const response = await fetch("/api/gemini/sensitivity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(query)
      });
      
      if (!response.ok) {
        throw new Error("Local server reported an error processing your optimal calibration.");
      }
      
      const data = await response.json();
      setConfig(data);
    } catch (err: any) {
      setError(err.message || "Failed to communicate with AI generation engine.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const resetGenerator = () => {
    setConfig(null);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" id="sensitivity-generator-container">
      
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-[#8B5CF6]xl md:text-4xl font-extrabold font-display text-white tracking-tight flex items-center justify-center gap-2">
          <Sparkles className="w-7 h-7 text-[#7C3AED]" />
          <span>AI Sensitivity Optimizer</span>
        </h2>
        <p className="text-gray-300 text-sm md:text-base mt-2 max-w-xl mx-auto leading-relaxed">
          আপনার পিসির স্পেসিফিকেশন এবং গেমিং স্টাইল অনুয়াযী বেস্ট Free Fire সেন্সিটিভিটি এবং এমুলেটর অপ্টিমাইজেশন স্ক্রিপ্ট তৈরি করুন।
        </p>
      </div>

      {!loading && !config && (
        <form onSubmit={handleGenerate} className="glass-panel bg-[#111111] p-6 md:p-8 rounded-3xl border border-white/10 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Device Type Select */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-[#7C3AED] font-bold mb-2">Device Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(["PC", "Mobile", "Tablet"] as const).map((dev) => (
                  <button
                    key={dev}
                    type="button"
                    onClick={() => {
                      setQuery({ 
                        ...query, 
                        deviceType: dev, 
                        pcSpecs: dev === "PC" ? "Medium-end" : undefined,
                        emulatorVersion: dev === "PC" ? "BlueStacks 5.12 (Aura)" : undefined
                      });
                    }}
                    className={`p-3 text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                      query.deviceType === dev
                        ? "bg-[#8B5CF6]/10 border-[#7C3AED] text-[#7C3AED] shadow-sm"
                        : "bg-[#1A1A1A]/50 border-white/10 text-gray-300 hover:border-white/10"
                    }`}
                  >
                    {dev}
                  </button>
                ))}
              </div>
            </div>

            {/* Gaming Style Selection */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-[#7C3AED] font-bold mb-2">Aim / Shot Style</label>
              <select
                value={query.gamingStyle}
                onChange={(e: any) => setQuery({ ...query, gamingStyle: e.target.value })}
                className="w-full bg-[#111111] text-sm text-gray-100 p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#7C3AED]"
              >
                <option value="Drag Headshot">Drag Headshot (One Tap Special)</option>
                <option value="One Tap">Pure One Tap M1887/Desert Eagle</option>
                <option value="Spray Control">Spray Control SMG/AR</option>
                <option value="All-Rounder">All-Rounder Balanced Standard</option>
              </select>
            </div>

            {query.deviceType === "PC" && (
              <>
                {/* PC specifications */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#7C3AED] font-bold mb-2">PC Specification</label>
                  <select
                    value={query.pcSpecs}
                    onChange={(e: any) => setQuery({ ...query, pcSpecs: e.target.value })}
                    className="w-full bg-[#111111] text-sm text-gray-100 p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#7C3AED]"
                  >
                    <option value="Low-end">Low-end (Dual Core / No GPU / 4GB RAM)</option>
                    <option value="Medium-end">Medium-end (i3 or i5 / GTX 1050 / 8GB RAM)</option>
                    <option value="High-end">High-end (i7 or Ryzen 5+ / RTX Graphics / 16GB RAM)</option>
                  </select>
                </div>

                {/* Emulator Version Selection */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#7C3AED] font-bold mb-2">Emulator Platform</label>
                  <select
                    value={query.emulatorVersion}
                    onChange={(e: any) => setQuery({ ...query, emulatorVersion: e.target.value })}
                    className="w-full bg-[#111111] text-sm text-gray-100 p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#7C3AED]"
                  >
                    <option value="BlueStacks 5.12 (Aura)">BlueStacks 5.12 (Aura Edition)</option>
                    <option value="LDPlayer 9 (Lite Patch)">LDPlayer 9 (Low-Lag version)</option>
                    <option value="MSI App Player 4.240">MSI App Player 4.240 (Pro Headshot)</option>
                    <option value="SmartGaga Lite 1.1">SmartGaga Lite 1.1 (Low PC)</option>
                  </select>
                </div>
              </>
            )}

            {/* Mouse DPI Input */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-[#7C3AED] font-bold mb-2">
                {query.deviceType === "PC" ? "Mouse Hardware DPI" : "Device Custom DPI (or Auto)"}
              </label>
              <input
                type="text"
                placeholder={query.deviceType === "PC" ? "e.g., 800, 1200, 1600" : "Auto, 320, 440..."}
                value={query.mouseDpi}
                onChange={(e) => setQuery({ ...query, mouseDpi: e.target.value })}
                className="w-full bg-[#111111] text-sm text-gray-100 p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#7C3AED]"
              />
            </div>

            {/* Static security details */}
            <div className="flex items-center gap-3 bg-[#1A1A1A] p-4 rounded-xl border border-white/10">
              <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-gray-100 uppercase font-mono">Anti-Cheat Safe</h4>
                <p className="text-[11px] text-gray-300 leading-normal">Our computations align strictly with official client DPI boundaries. 100% account protection.</p>
              </div>
            </div>

          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-[#8B5CF6] hover:bg-[#6c33cf] text-white font-bold tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            <Zap className="w-5 h-5 text-yellow-500 animate-pulse" />
            <span>CALIBRATE SYSTEM SENSITIVITY</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}

      {/* Loader screen with dynamic gaming calibration updates */}
      {loading && (
        <div className="glass-panel bg-[#111111] p-10 rounded-3xl border border-white/10 text-center space-y-6 flex flex-col items-center justify-center min-h-[350px] shadow-sm">
          <RefreshCw className="w-12 h-12 text-[#7C3AED] animate-spin" />
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white tracking-wide font-display">XP ZUNAYED Calibration Engine</h3>
            <p className="text-[#7C3AED] font-mono text-xs uppercase animate-pulse tracking-widest font-bold">
              {loadingMessages[loadingStep]}
            </p>
          </div>
          <div className="w-48 bg-white/10 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-[#8B5CF6] h-full transition-all duration-1000"
              style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-[#EF4444]/10 border border-[#EF4444]/20 text-red-700 p-4 rounded-xl text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="font-semibold text-sm">Failed to configure: {error}</span>
          </div>
          <button 
            type="button" 
            onClick={resetGenerator} 
            className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-neutral-800 transition-colors"
          >
            Reset Form
          </button>
        </div>
      )}

      {/* Completed computed display sensitivities */}
      {config && (
        <div className="space-y-8 animate-fade-in" id="evaluation-result-dashboard">
          
          <div className="p-1 px-4 bg-[#10B981]/10 border border-[#10B981]/20 rounded-full inline-flex items-center gap-1.5 text-emerald-600 text-xs font-mono uppercase font-bold tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#10B981]/100 animate-pulse" />
            <span>Success: Calibrated Profile Seeded</span>
          </div>

          {/* Grid coordinates */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[
              { label: "General", val: config.general },
              { label: "Red Dot", val: config.redDot },
              { label: "2x Scope", val: config.scope2x },
              { label: "4x Scope", val: config.scope4x },
              { label: "AWM Scope", val: config.awmScope },
              { label: "Free Look", val: config.freeLook }
            ].map((dial) => (
              <div key={dial.label} className="glass-panel bg-[#111111] p-4 rounded-2xl text-center border border-white/10 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-0.5 bg-[#8B5CF6]" />
                <div className="text-xs text-[#7C3AED] uppercase tracking-wider font-semibold font-mono mb-1">{dial.label}</div>
                <div className="text-[#8B5CF6]xl font-black text-white font-display leading-tight">{dial.val}</div>
                
                {/* Visual dial progress */}
                <div className="w-full bg-white/10 h-1.5 mt-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#7C3AED] to-purple-400 h-full"
                    style={{ width: `${dial.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Box specs */}
            <div className="glass-panel bg-[#111111] p-6 rounded-3xl border border-white/10 shadow-sm space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#7C3AED]" />
                <span>Emulator Recommended Parameters</span>
              </h3>

              <div className="space-y-3 divide-y divide-slate-50">
                <div className="flex justify-between items-center py-1.5 text-xs text-gray-200">
                  <span className="text-gray-300">Resolution Aspect</span>
                  <span className="text-white font-medium">{config.emulatorSettings.resolution}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 text-xs text-gray-200 pt-3">
                  <span className="text-gray-300">CPU Thread Cores</span>
                  <span className="text-white font-semibold font-mono">{config.emulatorSettings.cores}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 text-xs text-gray-200 pt-3">
                  <span className="text-gray-300">Memory Allocation</span>
                  <span className="text-white font-semibold font-mono">{config.emulatorSettings.ram}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 text-xs text-gray-200 pt-3">
                  <span className="text-gray-300">Graphics Engine</span>
                  <span className="text-purple-400 font-medium">{config.emulatorSettings.graphicsEngine}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 text-xs text-gray-200 pt-3">
                  <span className="text-gray-300">Interface Renderer</span>
                  <span className="text-white font-medium">{config.emulatorSettings.interfaceRenderer}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 text-xs text-gray-200 pt-3 flex-wrap gap-2">
                  <span className="text-gray-300">ASTC Decoding</span>
                  <span className="text-[#7C3AED] font-medium font-mono">{config.emulatorSettings.astcTexture}</span>
                </div>
              </div>
            </div>

            {/* Right Box optimizations */}
            <div className="glass-panel bg-[#111111] p-6 rounded-3xl border border-white/10 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#7C3AED] font-bold border-b border-white/10 pb-2 flex items-center gap-2">
                  <MousePointer className="w-4 h-4 text-[#7C3AED]" />
                  <span>XP ZUNAYED Optimization Guide</span>
                </h3>

                <ul className="space-y-3.5">
                  {config.additionalTweaks.map((tweak, i) => (
                    <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-gray-200">
                      <span className="font-bold text-[#7C3AED] shrink-0 font-mono">0{i+1}.</span>
                      <span>{tweak}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4 mt-6">
                <div>
                  <div className="text-[10px] text-gray-400 font-mono">RECOMMENDED HARDWARE</div>
                  <div className="text-sm font-bold text-[#7C3AED] font-mono tracking-tight">{config.dpiRecommended}</div>
                </div>

                <div className="flex gap-2">
                  {onSaveConfig && (
                    <button
                      onClick={() => {
                        onSaveConfig(config);
                        alert("Configuration saved matching your profile directory!");
                      }}
                      className="px-4 py-2 bg-[#8B5CF6]/10 hover:bg-purple-100 border border-purple-200 rounded-xl text-xs font-semibold text-[#7C3AED] transition-all cursor-pointer"
                    >
                      Save Configuration
                    </button>
                  )}
                  
                  <button
                    onClick={resetGenerator}
                    className="px-4 py-2 bg-[#1A1A1A] hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 rounded-xl transition-all cursor-pointer flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Recalibrate</span>
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
