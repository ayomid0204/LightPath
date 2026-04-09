
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, Clock, ArrowRight, Zap, Sparkles, Star, ShieldCheck, 
  ChevronRight, CheckCircle2, TrendingUp, Info, X, Shield, 
  CreditCard, Rocket, MessageCircle
} from 'lucide-react';
import { SERVICES } from '../constants';
import { Service, ServiceCategory } from '../types';

interface Props {
  onAddToCart: (service: Service) => void;
}

const ServiceCatalog: React.FC<Props> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceDetail, setSelectedServiceDetail] = useState<Service | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);
  const navigate = useNavigate();

  const filteredServices = SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: (ServiceCategory | 'All')[] = ['All', ...Object.values(ServiceCategory)];

  const handleSelectService = (service: Service) => {
    onAddToCart(service);
    setShowToast(service.name);
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <div className="space-y-16 animate-fade-in pb-20 relative">
      {/* Success Toast Notification */}
      {showToast && (
        <div className="fixed top-24 right-8 z-[110] animate-bounce-in">
          <div className="bg-emerald-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-emerald-400/50">
            <CheckCircle2 className="w-5 h-5" />
            <div className="text-left">
              <p className="text-[10px] font-black uppercase tracking-widest">Added Successfully</p>
              <p className="text-sm font-bold">{showToast} selected</p>
            </div>
          </div>
        </div>
      )}

      {/* Service Details Modal */}
      {selectedServiceDetail && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[3.5rem] overflow-hidden shadow-2xl">
            <button 
              onClick={() => setSelectedServiceDetail(null)}
              className="absolute top-8 right-8 z-20 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto relative">
                <img 
                  src={selectedServiceDetail.image} 
                  className="w-full h-full object-cover" 
                  alt={selectedServiceDetail.name} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              </div>

              <div className="p-10 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-brand-cyan">
                    <Shield className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Official Registration</span>
                  </div>
                  <h3 className="text-4xl font-bebas text-white leading-tight">{selectedServiceDetail.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{selectedServiceDetail.description}</p>
                </div>

                <div className="space-y-4">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Service Breakdown</p>
                  <div className="space-y-3">
                    {selectedServiceDetail.features?.map((f, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-500 uppercase">Total Fee</p>
                    <p className="text-2xl font-black text-white">₦{selectedServiceDetail.price.toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => {
                      handleSelectService(selectedServiceDetail);
                      setSelectedServiceDetail(null);
                    }}
                    className="px-8 py-4 bg-brand-cyan text-slate-950 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-xl shadow-cyan-500/20"
                  >
                    Confirm & Proceed
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-[9px] font-black uppercase tracking-[0.2em]">
          <TrendingUp className="w-3 h-3" /> Our Solutions
        </div>
        <h2 className="text-5xl md:text-8xl font-bebas text-white tracking-tight leading-none">
          CHOOSE YOUR <span className="text-gradient">SERVICE</span>
        </h2>
        <p className="text-slate-500 uppercase tracking-[0.2em] font-black text-[10px]">
          Professional ICT solutions for every educational and business milestone.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 p-10 glass-card rounded-[3.5rem] border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 blur-[80px] rounded-full pointer-events-none group-hover:bg-brand-cyan/10 transition-all"></div>
        
        <div className="flex flex-wrap gap-3 z-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3.5 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] transition-all border ${
                activeCategory === cat 
                  ? 'bg-brand-cyan text-slate-950 border-brand-cyan shadow-xl shadow-cyan-500/20 scale-105' 
                  : 'bg-white/5 border-white/5 text-slate-500 hover:text-white hover:bg-white/10 hover:border-white/10'
              }`}
            >
              {cat === 'All' ? 'Everything' : cat.split(' ')[0]}
            </button>
          ))}
        </div>
        
        <div className="relative group w-full xl:w-[450px] z-10">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-brand-cyan transition-colors" />
          <input 
            type="text" 
            placeholder="Search our catalog..." 
            className="w-full pl-16 pr-6 py-5 bg-black border border-white/10 rounded-[1.8rem] text-[11px] font-bold text-white outline-none focus:border-brand-cyan/50 focus:ring-4 focus:ring-brand-cyan/5 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredServices.map((service) => (
          <div 
            key={service.id} 
            className="group flex flex-col glass-card rounded-[3.5rem] overflow-hidden border-white/5 hover:border-brand-cyan/30 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(6,182,212,0.15)]"
          >
             {/* Service Image Section */}
             <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10"></div>
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover grayscale-[30%] opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200"; 
                  }}
                />
                
                {/* Floating Badges */}
                <div className="absolute top-8 left-8 z-20">
                  <div className="flex items-center gap-3">
                    <div className="p-4 bg-black/70 backdrop-blur-xl rounded-2xl border border-white/10 text-3xl shadow-2xl group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                  </div>
                </div>

                <div className="absolute top-8 right-8 z-20">
                   <div className="flex flex-col items-end gap-2">
                      <div className="px-5 py-2.5 bg-brand-cyan/90 backdrop-blur-md rounded-xl text-black font-black text-[11px] uppercase tracking-widest shadow-[0_10px_20px_-5px_rgba(6,182,212,0.5)]">
                        ₦{service.price.toLocaleString()}
                      </div>
                      <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[8px] font-bold uppercase tracking-wider text-white border border-white/10">
                        {service.processingTime}
                      </div>
                   </div>
                </div>
                
                <div className="absolute bottom-6 left-8 z-20 flex gap-2">
                   <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-emerald-500 text-[8px] font-black uppercase tracking-widest">
                     <ShieldCheck className="w-2.5 h-2.5" /> Verified
                   </div>
                </div>
             </div>

             {/* Content Section */}
             <div className="p-10 space-y-8 flex-grow flex flex-col relative">
               <div className="space-y-4">
                  <h3 className="text-4xl font-bebas text-white tracking-wide group-hover:text-brand-cyan transition-colors duration-500 leading-none">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-light line-clamp-2 italic">
                    {service.description}
                  </p>
               </div>

               {/* Premium Feature List */}
               <div className="space-y-4 flex-grow">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] mb-4">Core Features</p>
                  <div className="grid grid-cols-1 gap-3">
                    {service.features?.map((feature, i) => (
                      <div key={i} className="flex items-center gap-4 text-slate-300 group/feature">
                        <div className="w-6 h-6 rounded-lg bg-brand-cyan/5 border border-brand-cyan/10 flex items-center justify-center group-hover/feature:bg-brand-cyan group-hover/feature:text-slate-950 transition-all">
                          <CheckCircle2 className="w-3 h-3" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover/feature:text-white transition-colors">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
               </div>

               {/* Action Buttons Section - Updated for Functionality and Precise Styling */}
               <div className="pt-8 mt-auto flex items-center gap-4 border-t border-white/5">
                 <button 
                    onClick={() => handleSelectService(service)}
                    className="flex-grow py-5 bg-white text-slate-950 rounded-full font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-cyan hover:text-white transition-all flex items-center justify-center gap-3 group/btn shadow-2xl active:scale-95"
                 >
                    <span className="relative z-10">Select Service</span>
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform relative z-10" />
                 </button>
                 <button 
                    onClick={() => setSelectedServiceDetail(service)}
                    className="p-5 border border-white/10 rounded-full text-slate-500 hover:text-brand-cyan hover:border-brand-cyan/50 transition-all hover:bg-white/5 active:scale-90"
                    title="View More Info"
                 >
                   <Info className="w-5 h-5" />
                 </button>
               </div>
             </div>
          </div>
        ))}
      </div>

      {/* Modern Footer CTA */}
      <div className="relative p-16 lg:p-24 rounded-[4.5rem] overflow-hidden bg-white/[0.02] border border-white/5">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-blue/5 blur-[150px] rounded-full pointer-events-none"></div>
         <div className="absolute -left-20 -bottom-20 w-[400px] h-[400px] bg-brand-cyan/5 blur-[100px] rounded-full pointer-events-none"></div>
         
         <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-brand-blue/10 border border-brand-blue/20 rounded-2xl text-brand-blue text-[10px] font-black uppercase tracking-widest">
                <Sparkles className="w-4 h-4 fill-brand-blue" /> Premium Support
              </div>
              <h4 className="text-6xl md:text-7xl font-bebas text-white leading-none">
                CANT FIND THE <br/> RIGHT <span className="text-gradient">SOLUTION?</span>
              </h4>
              <p className="text-slate-400 text-xl font-light leading-relaxed max-w-lg">
                Our custom desk handles over <span className="text-white font-bold">200+ specialized requests</span> monthly. 
                If it's not here, our experts can still handle it for you.
              </p>
           </div>
           
           <div className="flex flex-col sm:flex-row gap-6 lg:justify-end">
              <Link to="/contact" className="px-16 py-6 bg-brand-blue text-white rounded-[2rem] font-black uppercase text-[12px] tracking-[0.3em] hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] text-center">
                 Consult an Expert
              </Link>
              <Link to="/about" className="px-12 py-6 border border-white/10 text-white rounded-[2rem] font-black uppercase text-[12px] tracking-[0.3em] hover:bg-white/5 transition-all text-center">
                 Our Credentials
              </Link>
           </div>
         </div>
      </div>
    </div>
  );
};

export default ServiceCatalog;
