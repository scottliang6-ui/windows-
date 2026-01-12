
import React, { useState, useCallback, useEffect } from 'react';
import { UserRole, ConnectionConfig } from './types';
import HostView from './components/HostView';
import ReceiverView from './components/ReceiverView';
import { 
  Monitor, 
  Users, 
  Activity, 
  Shield, 
  Settings, 
  Cpu, 
  Network, 
  Terminal,
  Server,
  ChevronRight,
  ArrowRight,
  Globe,
  Database
} from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.IDLE);
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [connectionConfig, setConnectionConfig] = useState<ConnectionConfig>({ hostIp: '', userName: '' });
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleReset = useCallback(() => {
    setRole(UserRole.IDLE);
    setIsProvisioning(false);
  }, []);

  const startReceiver = () => {
    if (connectionConfig.hostIp && connectionConfig.userName) {
      setRole(UserRole.RECEIVER);
    }
  };

  if (role === UserRole.HOST) return <HostView onExit={handleReset} />;
  if (role === UserRole.RECEIVER) return <ReceiverView onExit={handleReset} config={connectionConfig} />;

  return (
    <div className="flex h-screen bg-[#020617] text-slate-300 overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Navigation Sidebar */}
      <aside className="w-72 border-r border-slate-800 bg-[#0b1222] flex flex-col shrink-0">
        <div className="p-8 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <Server size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-[0.1em] uppercase">LANSync Pro</h1>
              <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest mt-0.5">Cluster v4.8</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3">
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-6 px-3">Infrastructure Node</div>
          {[
            { icon: <Monitor size={18} />, label: 'Cluster Manager', active: !isProvisioning },
            { icon: <Globe size={18} />, label: 'Node Connector', active: isProvisioning },
            { icon: <Database size={18} />, label: 'Data Registry' },
            { icon: <Shield size={18} />, label: 'Security Vault' },
            { icon: <Activity size={18} />, label: 'Health Metrics' },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-xs transition-all ${item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-500 hover:bg-slate-800/40 hover:text-slate-300'}`}
              disabled={!item.active && i < 2}
            >
              <span className={item.active ? 'text-white' : 'text-slate-600'}>{item.icon}</span>
              <span className="font-bold tracking-tight">{item.label}</span>
              {item.active && <ChevronRight size={14} className="ml-auto opacity-50" />}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800 bg-slate-900/20 space-y-4">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono font-bold uppercase">
               <Cpu size={14} />
               <span>Load: 4.2%</span>
             </div>
             <div className="w-12 h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-emerald-500" />
             </div>
          </div>
          <div className="text-[10px] text-slate-700 font-mono text-center">SYSTEM_TIME: {time}</div>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-10 bg-[#0b1222]/50 backdrop-blur-md">
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold">
            <span className="text-slate-500">System Root</span>
            <ChevronRight size={14} className="text-slate-800" />
            <span className="text-white">{isProvisioning ? 'Node Provisioning' : 'Cluster Selection'}</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest">Network Active</span>
             </div>
          </div>
        </header>

        <div className="flex-1 p-12 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {!isProvisioning ? (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="space-y-3">
                  <h2 className="text-4xl font-black text-white tracking-tight">LAN Operational Center</h2>
                  <p className="text-slate-400 text-sm max-w-xl leading-relaxed">Establish low-latency, high-resolution visual clusters within your infrastructure. Optimized for peer-to-peer data distribution.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Host Node Card */}
                  <div className="bg-[#0b1222] border border-slate-800 rounded-3xl p-10 space-y-8 hover:border-blue-500/50 transition-all shadow-2xl group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.03] text-blue-500 group-hover:opacity-[0.07] transition-opacity">
                      <Terminal size={140} />
                    </div>
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                      <Terminal size={28} className="text-white" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <h3 className="text-xl font-black text-white uppercase tracking-tight">Broadcaster Node</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">Native-resolution capture engine with UDP frame distribution and AI optimization.</p>
                    </div>
                    <button 
                      onClick={() => setRole(UserRole.HOST)}
                      className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98]"
                    >
                      Deploy Local Host
                    </button>
                  </div>

                  {/* Receiver Node Card */}
                  <div className="bg-[#0b1222] border border-slate-800 rounded-3xl p-10 space-y-8 hover:border-emerald-500/50 transition-all shadow-2xl group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.03] text-emerald-500 group-hover:opacity-[0.07] transition-opacity">
                      <Network size={140} />
                    </div>
                    <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <Network size={28} className="text-white" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <h3 className="text-xl font-black text-white uppercase tracking-tight">Receiver Node</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">Join a discovered cluster and synchronize with host display buffers via secure link.</p>
                    </div>
                    <button 
                      onClick={() => setIsProvisioning(true)}
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-emerald-900/20 active:scale-[0.98]"
                    >
                      Connect To Host
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-xl mx-auto bg-[#0b1222] border border-slate-800 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-500">
                <div className="px-10 py-8 border-b border-slate-800 bg-slate-900/40">
                  <h3 className="text-white text-lg font-black flex items-center gap-3 uppercase tracking-tight">
                    <Globe size={20} className="text-emerald-400" />
                    Node Handshake
                  </h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-[0.25em] font-bold mt-2 italic">Provisioning P2P data path parameters</p>
                </div>
                <div className="p-10 space-y-10">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Target Broadcast IP</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          placeholder="e.g., 192.168.1.104"
                          value={connectionConfig.hostIp}
                          onChange={(e) => setConnectionConfig({...connectionConfig, hostIp: e.target.value})}
                          className="w-full bg-[#020617] border border-slate-800 rounded-xl px-5 py-4 text-sm font-mono text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-800"
                        />
                        <div className="absolute right-4 top-4 text-slate-800 pointer-events-none uppercase font-bold text-[9px]">IPv4</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Local Identifier (Name)</label>
                      <input 
                        type="text" 
                        placeholder="e.g., TECH-OPS-01"
                        value={connectionConfig.userName}
                        onChange={(e) => setConnectionConfig({...connectionConfig, userName: e.target.value})}
                        className="w-full bg-[#020617] border border-slate-800 rounded-xl px-5 py-4 text-sm font-mono text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-800"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setIsProvisioning(false)}
                      className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all"
                    >
                      Abort
                    </button>
                    <button 
                      onClick={startReceiver}
                      disabled={!connectionConfig.hostIp || !connectionConfig.userName}
                      className="flex-[2] py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-20 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-900/20 active:scale-[0.98]"
                    >
                      Finalize Link <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
                <div className="px-10 py-5 bg-emerald-500/5 border-t border-slate-800 flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest">Awaiting Handshake ACK</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
