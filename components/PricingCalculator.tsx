
import React, { useState } from 'react';
import { Calculator, ShoppingBag, Info, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SERVICES } from '../constants';

const PricingCalculator: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const navigate = useNavigate();

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(sid => sid !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const totalAmount = SERVICES
    .filter(s => selectedServices.includes(s.id))
    .reduce((acc, curr) => acc + curr.price, 0);

  const handleProceed = () => {
    if (selectedServices.length > 0) {
      // Direct to services to "actually" pick them or simple portal dash
      navigate('/portal/dashboard');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan rounded-full text-[10px] font-black uppercase tracking-widest">
          <Calculator className="w-4 h-4" />
          Quote Builder
        </div>
        <h1 className="text-5xl font-bebas text-white">Custom Service <span className="text-gradient">Quote</span></h1>
        <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Select the services you need to calculate your total cost.</p>
      </div>

      <div className="bg-slate-900/40 rounded-[3rem] shadow-xl border border-white/5 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          {/* Service List */}
          <div className="md:col-span-3 p-8 md:p-12 space-y-8">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider font-bebas">Available Services</h3>
            <div className="space-y-4">
              {SERVICES.map((service) => {
                const isSelected = selectedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className={`w-full flex items-center gap-5 p-5 rounded-[2rem] border transition-all text-left ${
                      isSelected 
                        ? 'bg-brand-cyan/10 border-brand-cyan ring-4 ring-brand-cyan/5' 
                        : 'bg-black/40 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                      isSelected ? 'bg-brand-cyan text-black' : 'bg-slate-800 text-white'
                    }`}>
                      {service.icon}
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-white leading-tight uppercase text-sm tracking-wide">{service.name}</h4>
                      <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mt-1">{service.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-white">₦{service.price.toLocaleString()}</p>
                      {isSelected && <CheckCircle className="w-4 h-4 text-brand-cyan ml-auto mt-1" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="md:col-span-2 bg-black/60 backdrop-blur-md p-8 md:p-12 text-white flex flex-col border-l border-white/5">
            <div className="flex-grow space-y-8">
              <h3 className="text-xl font-bold uppercase tracking-wider font-bebas">Summary</h3>
              
              <div className="space-y-6">
                {selectedServices.length === 0 ? (
                  <div className="py-12 text-center text-slate-500 space-y-4">
                    <ShoppingBag className="w-12 h-12 mx-auto opacity-20" />
                    <p className="text-[10px] font-black uppercase tracking-widest">No services selected yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {SERVICES.filter(s => selectedServices.includes(s.id)).map(s => (
                      <div key={s.id} className="flex justify-between items-start animate-fade-in">
                        <span className="text-[10px] uppercase font-bold text-slate-400">{s.name}</span>
                        <span className="text-sm font-bold">₦{s.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {selectedServices.length > 0 && (
                <div className="pt-8 border-t border-white/5 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Total Quote</span>
                    <span className="text-3xl font-black text-brand-cyan">₦{totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-200 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <Info className="w-4 h-4 text-brand-yellow shrink-0" />
                    <p>Est. processing: {Math.max(...SERVICES.filter(s => selectedServices.includes(s.id)).map(s => parseInt(s.processingTime.split(' ')[0]) || 1))} days.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-10">
              <button 
                onClick={handleProceed}
                disabled={selectedServices.length === 0}
                className={`w-full py-6 rounded-2xl font-black uppercase text-[11px] tracking-widest transition-all flex items-center justify-center gap-3 ${
                  selectedServices.length > 0 
                    ? 'bg-white text-slate-950 hover:scale-105 active:scale-95 shadow-xl shadow-white/5' 
                    : 'bg-white/5 text-slate-700 cursor-not-allowed'
                }`}
              >
                Proceed to Request <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
