"use client";
import { useState } from "react";
import { 
  Send, Image as ImageIcon, Video, Zap, 
  Crown, Monitor, Upload, Loader2, Clock, Activity 
} from "lucide-react";

export default function StudioPage() {
  const [mode, setMode] = useState<"text-to-video" | "image-to-video">("text-to-video");
  const [quality, setQuality] = useState<"fast" | "pro">("fast");
  const [resolution, setResolution] = useState("1080p");
  const [duration, setDuration] = useState(6);
  const [fps, setFps] = useState(25);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
  
    const requestBody = { 
      prompt, 
      mode, 
      quality, 
      resolution, 
      duration, 
      fps 
    };
    
    console.log("🚀 Sending Request:", requestBody);
  
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
  
      const data = await res.json();
      
      if (data.success) {
        setVideoUrl(data.videoUrl);
      } else {
        alert("Error: " + data.error + (data.detail ? `\n\nDetail: ${data.detail}` : ""));
      }
    } catch (err) {
      console.error("❌ Request failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#050505] text-white">
      {/* Sidebar Controls */}
      <aside className="w-80 border-r border-zinc-800 p-6 space-y-8 bg-zinc-900/20 overflow-y-auto">
        {/* Mode & Quality */}
        <div className="space-y-6">
          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 mb-3 block tracking-widest">Mode</label>
            <div className="grid grid-cols-2 gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
              <button onClick={() => setMode("text-to-video")} className={`flex items-center justify-center gap-2 py-2 text-sm rounded-lg transition-all ${mode === "text-to-video" ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}><Video className="w-4 h-4" /> Text</button>
              <button onClick={() => setMode("image-to-video")} className={`flex items-center justify-center gap-2 py-2 text-sm rounded-lg transition-all ${mode === "image-to-video" ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}><ImageIcon className="w-4 h-4" /> Image</button>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 mb-3 block tracking-widest">Quality Path</label>
            <div className="space-y-2">
              {[
                { id: "fast", label: "Fast Path", icon: Zap, color: "text-yellow-500" },
                { id: "pro", label: "LTX-2 Pro", icon: Crown, color: "text-blue-500" },
              ].map((q) => (
                <div key={q.id} onClick={() => setQuality(q.id as any)} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${quality === q.id ? "border-blue-500 bg-blue-500/5 ring-1 ring-blue-500" : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"}`}>
                  <q.icon className={`w-4 h-4 ${quality === q.id ? q.color : "text-zinc-600"}`} />
                  <span className="text-sm font-medium">{q.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resolution Dropdown */}
        <div>
          <label className="text-xs font-bold uppercase text-zinc-500 mb-3 block tracking-widest">Resolution</label>
          <div className="relative">
            <Monitor className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
            <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer">
              <option value="1080p">1920x1080 (HD)</option>
              <option value="1440p">2560x1440 (2K)</option>
              <option value="4K">3840x2160 (4K)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Duration Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase text-zinc-500 tracking-widest flex items-center gap-2">
              <Clock className="w-3 h-3" /> Duration
            </label>
            <span className="text-blue-500 font-mono text-sm">{duration}s</span>
          </div>
          <input 
            type="range" 
            min="6" 
            max={quality === "fast" && resolution === "1080p" ? "20" : "10"} 
            step="2"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <p className="text-[10px] text-zinc-600 italic">Supported: 6s - {quality === "fast" && resolution === "1080p" ? "20s" : "10s"}</p>
        </div>

        {/* FPS Switcher */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase text-zinc-500 tracking-widest flex items-center gap-2">
            <Activity className="w-3 h-3" /> Frame Rate (FPS)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[25, 50].map((f) => (
              <button 
                key={f} 
                onClick={() => setFps(f)} 
                className={`py-2 text-xs rounded-lg border transition-all ${fps === f ? "border-blue-500 bg-blue-500/10 text-white" : "border-zinc-800 text-zinc-500"}`}
              >
                {f} FPS
              </button>
            ))}
          </div>
        </div>

        {mode === "image-to-video" && (
          <div className="pt-4 border-t border-zinc-800 animate-in fade-in">
            <label className="text-xs font-bold uppercase text-zinc-500 mb-3 block tracking-widest">Source Image</label>
            <div className="border-2 border-dashed border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 hover:border-zinc-700 bg-zinc-900/30 cursor-pointer">
              <Upload className="w-5 h-5 text-zinc-600" />
              <p className="text-[10px] text-zinc-500">Upload Reference</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Canvas */}
      <main className="flex-1 p-8 flex flex-col relative">
        <div className="flex-1 bg-zinc-900/30 border border-zinc-800 rounded-[2.5rem] flex items-center justify-center overflow-hidden shadow-2xl relative">
          {loading ? (
            <div className="flex flex-col items-center gap-6">
               <div className="relative">
                 <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                 <div className="absolute inset-0 blur-xl bg-blue-500/20 animate-pulse"></div>
               </div>
               <div className="text-center">
                 <p className="text-xl font-medium text-white">Rendering Video...</p>
                 <p className="text-sm text-zinc-500">This may take a minute based on duration</p>
               </div>
            </div>
          ) : videoUrl ? (
            <div className="relative w-full h-full group">
              <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain" />
              <a href={videoUrl} download className="absolute top-4 right-4 bg-black/50 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-xs hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100">
                Download MP4
              </a>
            </div>
          ) : (
            <div className="text-center space-y-4">
               <div className="w-20 h-20 bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto border border-zinc-700">
                  <Video className="w-8 h-8 text-zinc-600" />
               </div>
               <p className="text-zinc-500 font-medium">Ready to generate. Enter a prompt below.</p>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="mt-8 max-w-4xl mx-auto w-full relative">
          <textarea 
            placeholder="A majestic eagle soaring through clouds at sunset, 4k, high detail..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-[2rem] p-6 pr-20 text-lg outline-none focus:border-blue-500/50 transition-all min-h-[120px] shadow-2xl resize-none"
          />
          <button 
            onClick={handleGenerate}
            disabled={!prompt || loading}
            className="absolute right-4 bottom-4 p-4 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-600 rounded-2xl transition-all shadow-xl shadow-blue-600/20"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </main>
    </div>
  );
}