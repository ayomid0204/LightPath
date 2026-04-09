
import React from 'react';
import { 
  Activity, 
  Clock, 
  CheckCircle, 
  CreditCard, 
  ChevronRight,
  TrendingUp,
  FileText,
  AlertCircle,
  ShieldCheck,
  Home,
  ArrowRight
} from 'lucide-react';
import { Order } from '../types';
import { Link } from 'react-router-dom';

const UserDashboard: React.FC = () => {
  // Hardcoded sample orders removed to maintain a clean "anonymous" start for new users
  const activeOrders: Order[] = [];

  return (
    <div className="p-8 lg:p-16 space-y-12 max-w-[1200px] mx-auto animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-white tracking-tighter">Welcome back!</h1>
          <p className="text-slate-500">Track your requests and manage your files below.</p>
        </div>
        <div className="flex items-center gap-4 px-6 py-4 glass-card rounded-2xl">
           <div className="text-right">
              <p className="text-[9px] font-black text-slate-500 uppercase">Current Balance</p>
              <p className="text-lg font-black text-white">₦0</p>
           </div>
           <div className="p-2.5 bg-brand-blue rounded-xl text-white"><CreditCard className="w-4 h-4" /></div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-slate-900/40 rounded-3xl border border-white/5 overflow-hidden">
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
                 <h2 className="text-xl font-black text-white">My Requests</h2>
                 <button className="text-[10px] font-black uppercase text-brand-cyan">See All</button>
              </div>
              <div className="divide-y divide-white/5 min-h-[300px] flex items-center justify-center">
                 {activeOrders.length === 0 ? (
                   <div className="text-center space-y-4 opacity-40">
                      <Clock className="w-12 h-12 mx-auto text-slate-600" />
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">No active requests yet</p>
                      <Link to="/services" className="inline-block px-6 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] font-black uppercase text-white hover:bg-white/10 transition-all">Start a service</Link>
                   </div>
                 ) : (
                   activeOrders.map((order) => (
                     <div key={order.id} className="p-8 group hover:bg-white/[0.02] transition-all">
                        <div className="flex flex-col sm:flex-row justify-between gap-6">
                           <div className="flex items-center gap-6">
                              <div className="w-12 h-12 bg-slate-950 rounded-xl flex items-center justify-center text-xl border border-white/10">
                                 {order.serviceId === 'cac-reg' ? '💼' : '🎓'}
                              </div>
                              <div>
                                 <h3 className="font-bold text-white">{order.serviceName}</h3>
                                 <p className="text-[10px] text-slate-500 uppercase font-black mt-1">ID: {order.id} • {order.date}</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-6">
                              <div className="text-right">
                                 <p className="font-black text-white">₦{order.amount.toLocaleString()}</p>
                                 <span className={`inline-flex items-center gap-1 text-[9px] font-black uppercase mt-1 ${
                                   order.status === 'Processing' ? 'text-brand-cyan' : 'text-brand-orange'
                                 }`}>
                                   {order.status === 'Processing' ? 'We are working on it' : 'Send us files'}
                                 </span>
                              </div>
                              <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10"><ChevronRight className="w-4 h-4" /></button>
                           </div>
                        </div>
                     </div>
                   ))
                 )}
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <Link to="/portal/vault" className="block glass-card p-10 rounded-3xl space-y-6 hover:border-brand-cyan transition-all">
              <ShieldCheck className="w-12 h-12 text-brand-cyan" />
              <h3 className="text-xl font-black text-white">Document Folder</h3>
              <p className="text-sm text-slate-500">Access all your verified certificates in one safe place.</p>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase text-brand-cyan">Go to folder <ArrowRight className="w-3 h-3" /></div>
           </Link>

           <div className="glass-card p-10 rounded-3xl space-y-6">
              <h3 className="text-xl font-black text-white">Help Center</h3>
              <div className="space-y-4">
                 <a href="https://wa.me/message/UHQMDCD64VWJO1" target="_blank" rel="noreferrer" className="w-full flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                    <span className="text-xs font-bold text-slate-300">WhatsApp Support</span>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                 </a>
                 <Link to="/contact" className="w-full flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                    <span className="text-xs font-bold text-slate-300">Email Support</span>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                 </Link>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
