
import React, { useState, useRef } from 'react';
import { 
  FileText, Search, Upload, Shield, Trash2, Download, MoreVertical, 
  Sparkles, Loader2, CheckCircle, AlertCircle, X
} from 'lucide-react';
import { Document as DocType } from '../types';

const DocumentVault: React.FC = () => {
  const [documents, setDocuments] = useState<DocType[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      const newDoc: DocType = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'Pending',
        url: '#'
      };
      setDocuments([newDoc, ...documents]);
      setIsUploading(false);
    }, 1500);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this document from your vault?")) {
      setDocuments(documents.filter(d => d.id !== id));
    }
  };

  const handleDownload = (name: string) => {
    alert(`Downloading ${name}... [DEMO]`);
  };

  return (
    <div className="p-8 lg:p-12 space-y-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-5xl font-bebas text-white">MY <span className="text-gradient">VAULT</span></h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Safely store and download your files here.</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="bg-brand-blue text-white px-8 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-3 shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50"
        >
          {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {isUploading ? 'Uploading...' : 'Upload Document'}
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
      </div>

      <div className="bg-slate-900/40 rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
         <div className="p-8 border-b border-white/5 bg-white/5 flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SECURED CLOUD STORAGE</span>
            <div className="flex items-center gap-2">
               <Shield className="w-3.5 h-3.5 text-brand-cyan" />
               <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">AES-256 Encrypted</span>
            </div>
         </div>
         <div className="divide-y divide-white/5">
            {documents.length === 0 && !isUploading ? (
              <div className="p-32 text-center space-y-6 flex flex-col items-center animate-fade-in">
                 <div className="w-24 h-24 bg-white/5 rounded-[2rem] border border-white/5 flex items-center justify-center">
                    <Shield className="w-12 h-12 text-slate-800" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-2xl font-bebas text-white tracking-wide">Your vault is empty</p>
                    <p className="text-[10px] text-slate-500 max-w-xs mx-auto font-black uppercase tracking-widest">Upload your JAMB results or certificates for safe keeping.</p>
                 </div>
              </div>
            ) : (
              <div className="min-h-[200px]">
                {isUploading && (
                  <div className="p-8 flex items-center justify-center animate-pulse border-b border-white/5 bg-brand-blue/5">
                    <div className="flex items-center gap-4">
                      <Loader2 className="w-5 h-5 animate-spin text-brand-blue" />
                      <span className="text-[10px] font-black uppercase text-brand-blue tracking-widest">Saving document to encrypted storage...</span>
                    </div>
                  </div>
                )}
                {documents.map((doc) => (
                  <div key={doc.id} className="p-8 flex items-center justify-between group hover:bg-white/[0.02] transition-all animate-fade-in">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-brand-cyan transition-colors shadow-lg">
                        <FileText className="w-7 h-7 text-brand-cyan" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{doc.name}</h4>
                        <p className="text-[9px] text-slate-500 uppercase font-black mt-1.5 tracking-widest">{doc.uploadDate} • {doc.type.split('/')[1]}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase flex items-center gap-2 border ${
                        doc.status === 'Verified' 
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                          : 'bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20'
                      }`}>
                        {doc.status === 'Verified' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5 animate-pulse" />}
                        {doc.status}
                      </span>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handleDownload(doc.name)}
                          className="p-3 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                          title="Download"
                        >
                          <Download className="w-4.5 h-4.5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(doc.id)}
                          className="p-3 bg-white/5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default DocumentVault;
