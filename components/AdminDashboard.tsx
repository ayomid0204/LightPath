
import React from 'react';
import { 
  Users, FileCheck, BarChart3, Settings, Plus, Search, MoreVertical, 
  TrendingUp, UserPlus, ArrowUpRight, ArrowDownRight, Activity
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const handleAction = (action: string) => {
    // Standard mock action feedback
    alert(`Admin action: ${action} initiated. [DEMO MODE]`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-bebas text-white">Admin <span className="text-gradient">Console</span></h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">System metrics and service queue management.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleAction("Create Service")}
            className="bg-white/5 border border-white/10 text-white px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-all"
          >
            <Plus className="w-4 h-4" /> New Service
          </button>
          <button 
            onClick={() => handleAction("Generate Report")}
            className="bg-brand-blue text-white px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:brightness-110 transition-all"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Monthly Revenue', value: '₦1.4M', trend: '+12.5%', isUp: true },
          { label: 'Active Applications', value: '432', trend: '+5.2%', isUp: true },
          { label: 'Verification Load', value: '92%', trend: '-2.1%', isUp: false }
        ].map((stat, idx) => (
          <div key={idx} className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-white/5 space-y-4 hover:border-white/10 transition-all">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-bebas text-white">{stat.value}</h3>
              <div className={`flex items-center gap-1 text-[10px] font-black ${stat.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.isUp ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table & Task List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-slate-900/40 rounded-[2.5rem] border border-white/5 overflow-hidden flex flex-col">
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/5">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider font-bebas">Recent Applications</h3>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <input type="text" placeholder="Search orders..." className="pl-12 pr-4 py-2 bg-black border border-white/10 rounded-xl text-[10px] font-bold text-white outline-none focus:border-brand-cyan w-64" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5">
                  <th className="px-8 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">Client</th>
                  <th className="px-8 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">Service</th>
                  <th className="px-8 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1, 2, 3, 4, 5].map((item) => (
                  <tr key={item} className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center font-black text-slate-500 text-xs">U{item}</div>
                        <div>
                          <p className="font-bold text-white text-xs">User {item}032</p>
                          <p className="text-[9px] text-slate-500 uppercase font-black">Lagos, NG</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-semibold text-slate-300 text-xs">JAMB Registration</p>
                      <p className="text-[9px] text-slate-500 font-black uppercase">₦6,700</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 bg-brand-yellow/10 text-brand-yellow rounded-lg text-[8px] font-black uppercase tracking-widest">Pending</span>
                    </td>
                    <td className="px-8 py-6">
                      <button onClick={() => handleAction(`Process Order ${item}`)} className="text-brand-cyan font-black text-[9px] uppercase tracking-widest hover:underline">Process</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-brand-blue rounded-[2.5rem] p-10 text-white space-y-6 shadow-xl shadow-blue-500/10">
            <h3 className="text-xl font-bold flex items-center gap-2 uppercase font-bebas tracking-wider">
              <Activity className="w-5 h-5" />
              System Status
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Payment Gateway', status: 'Online', color: 'bg-emerald-400' },
                { name: 'JAMB API', status: 'Online', color: 'bg-emerald-400' },
                { name: 'CAC Portal', status: 'Delayed', color: 'bg-brand-yellow' },
                { name: 'SMS Engine', status: 'Online', color: 'bg-emerald-400' }
              ].map((sys, idx) => (
                <div key={idx} className="flex items-center justify-between bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
                  <span className="text-[10px] font-black uppercase tracking-widest">{sys.name}</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${sys.color} animate-pulse`}></div>
                    <span className="text-[8px] font-black uppercase tracking-widest opacity-80">{sys.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/40 rounded-[2.5rem] p-10 border border-white/5 space-y-6">
            <h3 className="text-xl font-bold text-white uppercase font-bebas tracking-wider">Staff Performance</h3>
            <div className="space-y-6">
              {[
                { name: 'Tunde O.', role: 'Document Specialist', processed: 45 },
                { name: 'Chioma A.', role: 'Verification Officer', processed: 32 }
              ].map((staff, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center font-black text-slate-500 uppercase">
                    {staff.name.charAt(0)}
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-white text-xs">{staff.name}</h4>
                    <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest">{staff.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-brand-cyan text-sm">{staff.processed}</p>
                    <p className="text-[8px] text-slate-500 font-black uppercase">Done</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
