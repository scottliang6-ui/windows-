
import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, 
  StopCircle, 
  Play, 
  Settings, 
  Users, 
  Activity, 
  Sparkles, 
  Loader2, 
  Monitor, 
  Cpu, 
  Zap,
  Info,
  Clock,
  Terminal,
  Copy,
  Check
} from 'lucide-react';
import { PeerInfo, GeminiAnalysisResult } from '../types';
import { analyzeScreenFrame } from '../services/geminiService';

interface HostViewProps {
  onExit: () => void;
}

const HostView: React.FC<HostViewProps> = ({ onExit }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [peers, setPeers] = useState<PeerInfo[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<GeminiAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [bitrate, setBitrate] = useState(0);
  const [copied, setCopied] = useState(false);
  
  // Simulated System Info - in a real desktop app these would be fetched from OS
  const [systemInfo] = useState({
    hostname: 'DESKTOP-LAN-NODE-PRO',
    ip: '192.168.1.104',
    os: 'Windows 11 Enterprise'
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    let interval: any;
    if (isSharing) {
      interval = setInterval(() => {
        setBitrate(Math.floor(Math.random() * 50) + 120); 
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isSharing]);

  const copyIp = () => {
    navigator.clipboard.writeText(systemInfo.ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const startSharing = async () => {
    try {
      // getDisplayMedia is supported by all modern browsers without special admin permissions
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          width: { ideal: 3840 },
          height: { ideal: 2160 },
          frameRate: { ideal: 60 }
        },
        audio: true
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
      setIsSharing(true);

      // Simulate a discovery event
      setPeers([
        { id: '1', name: 'REMOTE-USER-01', latency: 1, status: 'connected' },
      ]);

      stream.getVideoTracks()[0].onended = () => stopSharing();
    } catch (err) {
      console.error("Permission denied or capture failed:", err);
    }
  };

  const stopSharing = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsSharing(false);
    setPeers([]);
    setAiAnalysis(null);
  };

  const runAiAnalysis = async () => {
    if (!videoRef.current || !isSharing) return;
    setIsAnalyzing(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const base64 = canvas.toDataURL('image/jpeg', 0.8);
        const result = await analyzeScreenFrame(base64);
        setAiAnalysis(result);
      }
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#020617] text-slate-300 font-sans overflow-hidden">
      {/* Sidebar - Node Identification & Metrics */}
      <aside className="w-80 border-r border-slate-800 bg-[#0b1222] flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <button onClick={onExit} className="p-2 hover:bg-slate-800 rounded transition-colors text-slate-500 hover:text-white">
            <ChevronLeft size={18} />
          </button>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Host Console</div>
          <Settings size={16} className="text-slate-600" />
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-8">
          {/* Identity Block - Essential for Receiver Connection */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold text-blue-500 uppercase flex items-center gap-2 tracking-[0.15em]">
              <Info size={12} /> Local Node ID
            </h3>
            <div className="bg-[#020617] border border-slate-800 rounded-xl overflow-hidden font-mono shadow-2xl">
              <div className="p-4 space-y-4">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-600 uppercase font-bold">Host Computer Name</span>
                  <div className="text-sm text-white font-bold">{systemInfo.hostname}</div>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-600 uppercase font-bold">Local IP Address</span>
                  <div className="flex items-center justify-between group">
                    <div className="text-lg text-emerald-400 font-bold">{systemInfo.ip}</div>
                    <button 
                      onClick={copyIp}
                      className="p-1.5 hover:bg-slate-800 rounded text-slate-500 transition-colors"
                      title="Copy IP to clipboard"
                    >
                      {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="px-4 py-2 bg-slate-900/50 border-t border-slate-800 text-[9px] text-slate-500 flex justify-between items-center italic">
                <span>Direct LAN Link Ready</span>
                <span className="text-blue-500 font-bold">SECURED</span>
              </div>
            </div>
          </div>

          {/* Connected Listeners List */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2">
              <Users size={12} /> Live Listeners ({peers.length})
            </h3>
            <div className="space-y-2">
              {peers.map(peer => (
                <div key={peer.id} className="p-3 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-between group animate-in slide-in-from-right-2">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
                    <span className="text-xs font-bold text-white tracking-tight">{peer.name}</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-600 uppercase">Latency: {peer.latency}ms</span>
                </div>
              ))}
              {peers.length === 0 && (
                <div className="py-10 text-center border border-dashed border-slate-800 rounded-xl text-slate-700 text-[10px] uppercase font-bold tracking-[0.2em]">
                  No active links
                </div>
              )}
            </div>
          </div>

          {/* Bitrate & Performance Metrics */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2">
              <Activity size={12} /> Data Pipeline
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline font-mono">
                <span className="text-[9px] text-slate-600 uppercase">Thruput</span>
                <span className="text-xl font-bold text-white">{isSharing ? bitrate : 0} <span className="text-[10px] text-slate-500">Mb/s</span></span>
              </div>
              <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  style={{width: isSharing ? `${(bitrate/250)*100}%` : '0%'}} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Global Control Button */}
        <div className="p-5 border-t border-slate-800 bg-slate-950/50">
          <button 
            onClick={isSharing ? stopSharing : startSharing}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all ${
              isSharing 
                ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-xl shadow-rose-900/20 active:scale-[0.98]' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-900/20 active:scale-[0.98]'
            }`}
          >
            {isSharing ? <StopCircle size={18} /> : <Play size={18} />}
            {isSharing ? 'Terminate Broadcast' : 'Initial Link'}
          </button>
        </div>
      </aside>

      {/* Main Stream Rendering Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#020617]">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#0b1222]/30 backdrop-blur-md z-10">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
               <div className={`w-2 h-2 rounded-full ${isSharing ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
               <h2 className="text-xs font-bold text-white tracking-[0.25em] uppercase">LANSync Broadcast Node</h2>
            </div>
            <div className="h-5 w-px bg-slate-800" />
            <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500 uppercase">
              <span className="flex items-center gap-2"><Cpu size={12} /> {systemInfo.os}</span>
              <span className="flex items-center gap-2"><Monitor size={12} /> ID: {systemInfo.hostname}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button 
                onClick={runAiAnalysis}
                disabled={!isSharing || isAnalyzing}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white rounded-lg text-[10px] font-bold flex items-center gap-2 transition-all border border-slate-700 uppercase tracking-widest shadow-lg"
              >
                {isAnalyzing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} className="text-yellow-400" />}
                Run AI Diagnostic
              </button>
          </div>
        </header>

        <div className="flex-1 p-6 flex flex-col overflow-hidden relative">
          <div className="flex-1 bg-black rounded-2xl border border-slate-800/50 shadow-2xl relative overflow-hidden flex items-center justify-center">
            {!isSharing ? (
              <div className="text-center space-y-6">
                 <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center text-slate-800 mx-auto shadow-inner">
                    <Monitor size={40} />
                 </div>
                 <div className="space-y-2">
                   <p className="text-slate-600 text-sm font-bold uppercase tracking-[0.3em]">System Standby</p>
                   <p className="text-[10px] text-slate-800 font-mono italic">Enter broadcast mode to begin transmission</p>
                 </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#020617]">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="max-w-full max-h-full object-contain shadow-2xl transition-all duration-500"
                />
                
                {/* HUD Data Overlay */}
                <div className="absolute top-6 left-6 flex flex-col gap-2 pointer-events-none">
                   <div className="px-3 py-1.5 bg-black/60 backdrop-blur-xl border border-white/5 rounded-lg font-mono text-[10px] text-white flex items-center gap-2">
                     <span className="text-blue-400 font-bold">SRC_RES:</span>
                     {videoRef.current?.videoWidth || 3840} x {videoRef.current?.videoHeight || 2160}
                   </div>
                   <div className="px-3 py-1.5 bg-black/60 backdrop-blur-xl border border-white/5 rounded-lg font-mono text-[10px] text-white flex items-center gap-2">
                     <span className="text-emerald-400 font-bold">FRAME_RT:</span>
                     60.00 FPS
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Terminal Output */}
          <div className="h-56 mt-6 bg-black border border-slate-800 rounded-2xl overflow-hidden flex flex-col font-mono shadow-2xl">
            <div className="px-5 py-3 bg-[#0b1222] border-b border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2 tracking-[0.2em]">
                <Terminal size={14} className="text-blue-500" /> AI-Link Diagnostic Log
              </span>
              <div className="flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-slate-800" />
                 <div className="w-2 h-2 rounded-full bg-slate-800" />
              </div>
            </div>
            <div className="flex-1 p-5 overflow-y-auto space-y-4 text-[11px] leading-relaxed">
              {aiAnalysis ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                   <div className="flex gap-3">
                     <span className="text-blue-500 font-bold whitespace-nowrap">[SCAN_LOG]:</span>
                     <span className="text-slate-300 italic">{aiAnalysis.summary}</span>
                   </div>
                   <div className="flex gap-3 flex-wrap">
                     <span className="text-slate-600 font-bold whitespace-nowrap">[TAGS]:</span>
                     <div className="flex gap-2">
                        {aiAnalysis.tags.map(t => (
                          <span key={t} className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md text-[9px] uppercase font-bold tracking-tighter">#{t}</span>
                        ))}
                     </div>
                   </div>
                   <div className="space-y-1">
                     <span className="text-emerald-500 font-bold block mb-2">[REMOTE_OPTIMIZATION]:</span>
                     {aiAnalysis.suggestions.map((s, i) => (
                       <div key={i} className="flex gap-3 text-slate-500 border-l border-slate-800 pl-4 py-0.5">
                         <span className="text-emerald-400">»</span>
                         <span>{s}</span>
                       </div>
                     ))}
                   </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-800 italic uppercase tracking-widest text-[10px]">
                   Awaiting analysis trigger...
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HostView;
