
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Maximize, 
  MessageSquare, 
  Shield, 
  Wifi, 
  Users, 
  Headphones, 
  Activity,
  Box,
  Share2,
  Lock,
  Globe,
  Terminal,
  Server
} from 'lucide-react';
import { ConnectionConfig } from '../types';

interface ReceiverViewProps {
  onExit: () => void;
  config: ConnectionConfig;
}

const ReceiverView: React.FC<ReceiverViewProps> = ({ onExit, config }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<{user: string, text: string}[]>([]);
  const [streamData] = useState({
    resolution: '3840 x 2160',
    protocol: 'UDP_FAST_ENC',
    bitrate: '142.4 Mbps'
  });

  useEffect(() => {
    // Handshake simulation for local discovery
    const timer = setTimeout(() => setIsConnected(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-screen bg-[#020617] text-slate-300 font-sans overflow-hidden">
      {/* Sidebar for Node Context & Collaboration */}
      <aside className="w-80 border-r border-slate-800 bg-[#0b1222] flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <button onClick={onExit} className="p-2 hover:bg-slate-800 rounded transition-colors text-slate-500">
            <ChevronLeft size={18} />
          </button>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Client Console</div>
          <Share2 size={16} className="text-slate-600 hover:text-white cursor-pointer" />
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-8 font-mono">
          {/* Identity Info */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2">
              <Server size={12} /> Link Topology
            </h3>
            <div className="bg-[#020617] border border-slate-800 rounded-xl p-4 space-y-4 shadow-xl">
               <div className="space-y-1">
                  <span className="text-[9px] text-slate-600 uppercase font-bold tracking-tighter">Target IP Address</span>
                  <div className="text-sm text-blue-400 font-bold">{config.hostIp}</div>
               </div>
               <div className="space-y-1">
                  <span className="text-[9px] text-slate-600 uppercase font-bold tracking-tighter">Auth User (Local)</span>
                  <div className="text-sm text-white font-bold">{config.userName.toUpperCase()}</div>
               </div>
               <div className="h-px bg-slate-800" />
               <div className="flex justify-between items-center">
                  <span className="text-[9px] text-slate-600 font-bold uppercase">Encryption</span>
                  <span className="text-[10px] text-emerald-500 font-bold">AES-GCM</span>
               </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="space-y-4">
            <h4 className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] border-b border-slate-800 pb-2">Cluster Events</h4>
            <div className="space-y-4 text-[11px]">
              <div className="text-slate-500 italic flex gap-2">
                <span className="text-blue-500">»</span> 
                {isConnected ? 'Handshake complete. Link stable.' : 'Awaiting packet header from host...'}
              </div>
              {messages.map((m, i) => (
                <div key={i} className="space-y-1 group border-l-2 border-slate-800 pl-4 py-1 hover:border-blue-500/50 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-blue-400 font-bold uppercase tracking-tight text-[10px]">{m.user}</span>
                    <span className="text-[9px] text-slate-700">T+{i+1}s</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Messaging Interface */}
        <div className="p-5 border-t border-slate-800 bg-slate-950/30">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Send command to host..."
              className="w-full bg-[#020617] border border-slate-800 rounded-lg px-4 py-3 text-[11px] font-mono focus:outline-none focus:border-blue-500/50 transition-all text-slate-300 shadow-inner"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  if (target.value) {
                    setMessages([...messages, {user: config.userName, text: target.value}]);
                    target.value = '';
                  }
                }
              }}
            />
            <div className="absolute right-3 top-3.5 text-[9px] font-bold text-slate-700 uppercase pointer-events-none">
              Enter
            </div>
          </div>
        </div>
      </aside>

      {/* Main Stream Area - Adaptive Container */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-800 bg-[#0b1222]/50 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <Wifi size={18} className="text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]" />
              <h2 className="text-xs font-bold text-white tracking-[0.25em] uppercase">Remote Session: {config.hostIp}</h2>
            </div>
            <div className="h-5 w-px bg-slate-800" />
            <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500 font-bold uppercase">
               <span className="flex items-center gap-2"><Lock size={12} className="text-blue-500" /> Secure_P2P</span>
               <span className="flex items-center gap-2"><Activity size={12} className="text-emerald-400" /> Latency: 0.82ms</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 text-slate-500 hover:text-white transition-colors bg-slate-800/50 rounded-lg border border-slate-700">
              <Maximize size={18} />
            </button>
          </div>
        </header>

        <div className="flex-1 bg-black p-6 flex flex-col items-center justify-center overflow-hidden">
          {!isConnected ? (
            <div className="flex flex-col items-center gap-10 animate-pulse">
              <div className="relative">
                <div className="w-20 h-20 border-2 border-slate-800 border-t-emerald-500 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Globe size={28} className="text-emerald-500/30" />
                </div>
              </div>
              <div className="text-center space-y-3 font-mono">
                <h3 className="text-sm font-bold text-white uppercase tracking-[0.4em]">Synching with Cluster...</h3>
                <div className="flex flex-col gap-1">
                   <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">Node Address: {config.hostIp}</p>
                   <p className="text-[9px] text-slate-700 italic uppercase">Negotiating high-fidelity data path</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-full relative group bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/50 shadow-2xl flex items-center justify-center">
              {/* Simulated Adaptive Resolution Feed */}
              <img 
                src="https://picsum.photos/seed/enterprise/3840/2160" 
                alt="Remote Host Native Feed" 
                className="max-w-full max-h-full object-contain shadow-2xl transition-all duration-700 filter saturate-[1.1] contrast-[1.05]"
              />
              
              {/* Floating Real-time Telemetry Overlay */}
              <div className="absolute top-6 right-6 flex flex-col gap-2 pointer-events-none">
                <div className="px-3 py-2 bg-black/70 backdrop-blur-xl border border-white/5 rounded-lg font-mono text-[10px] text-emerald-400 flex items-center justify-between gap-6 shadow-2xl">
                  <span className="text-slate-500 font-bold uppercase">RESOLUTION</span>
                  <span className="font-bold">{streamData.resolution}</span>
                </div>
                <div className="px-3 py-2 bg-black/70 backdrop-blur-xl border border-white/5 rounded-lg font-mono text-[10px] text-blue-400 flex items-center justify-between gap-6 shadow-2xl">
                  <span className="text-slate-500 font-bold uppercase">BITRATE</span>
                  <span className="font-bold uppercase">{streamData.bitrate}</span>
                </div>
                <div className="px-3 py-2 bg-black/70 backdrop-blur-xl border border-white/5 rounded-lg font-mono text-[10px] text-white flex items-center justify-between gap-6 shadow-2xl">
                  <span className="text-slate-500 font-bold uppercase">PROTOCOL</span>
                  <span className="font-bold uppercase">{streamData.protocol}</span>
                </div>
              </div>

              {/* Watermark/Identity Badge */}
              <div className="absolute bottom-6 left-6 group-hover:opacity-100 opacity-60 transition-opacity">
                 <div className="px-4 py-2 bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/30 rounded-xl flex items-center gap-3 text-[10px] font-bold text-emerald-400 uppercase tracking-[0.1em] shadow-lg">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                   Verified Link: {config.userName.toUpperCase()}
                 </div>
              </div>

              {/* Resolution Info Label */}
              <div className="absolute bottom-6 right-6 font-mono text-[9px] text-slate-700 italic tracking-widest uppercase">
                Adapt: Scale_Contain_Fit
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ReceiverView;
