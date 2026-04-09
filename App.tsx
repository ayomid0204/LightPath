
import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { 
  Home as HomeIcon, ShoppingBag, User as UserIcon, FileText, MessageSquare, Settings, 
  Plus, Menu, X, ChevronRight, ShieldCheck, CreditCard, Clock, 
  Lightbulb as BulbIcon, MapPin, BookOpen, LogOut, LayoutDashboard, 
  Users, TrendingUp, Sun, Moon, Search, Lock, Mail, ArrowRight, Eye, EyeOff, Sparkles, Activity,
  Bell, Heart, ShoppingCart, Zap, GraduationCap, Phone, Star, Send, Instagram, Facebook, Linkedin, Twitter,
  CheckCircle, ArrowLeft, MousePointer2, Smartphone, Rocket, Target, HeartHandshake, Cpu, Globe,
  Shield, Zap as ZapIcon, Headphones, BellRing, CheckCircle2, MessageCircle
} from 'lucide-react';
import { SERVICES, TESTIMONIALS } from './constants';
import { Service, ServiceCategory, Order, Document as DocType, User } from './types';
import ServiceCatalog from './components/ServiceCatalog';
import DocumentVault from './components/DocumentVault';
import AIChatbot from './components/AIChatbot';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import PricingCalculator from './components/PricingCalculator';

// --- Global Notification Store ---
const NotificationContext = createContext<{ notify: (msg: string) => void }>({ notify: () => {} });
const useNotification = () => useContext(NotificationContext);

// --- Auth Context ---
interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string) => Promise<boolean>;
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext required");
  return ctx;
};

const INITIAL_USERS: User[] = [
  { id: 'ADM-01', name: 'Ayomi Admin', email: 'ayomiict@gmail.com', role: 'admin', joinedAt: '2023-05-12', status: 'active' }
];

// --- Shared Components ---
const LogoText = ({ size = "md", isHero = false }: { size?: "sm" | "md" | "lg", isHero?: boolean }) => {
  const fontSizes = { 
    sm: "text-xl", 
    md: "text-3xl", 
    lg: isHero ? "text-[5rem] md:text-[8rem] lg:text-[10rem]" : "text-6xl" 
  };
  
  return (
    <div className={`flex items-center font-bebas tracking-[-0.02em] select-none ${fontSizes[size]} leading-none`}>
      <span className="text-white">L</span>
      <div className={`relative flex items-center justify-center ${isHero ? 'mx-2' : 'mx-1'}`}>
        <div className={`absolute inset-0 bg-brand-yellow/20 blur-[50px] rounded-full ${isHero ? 'scale-150' : 'scale-125'}`}></div>
        <div className={`absolute inset-0 bg-brand-yellow/40 blur-[20px] rounded-full animate-pulse-slow ${isHero ? 'scale-110' : 'scale-100'}`}></div>
        <BulbIcon 
          className="text-brand-yellow relative z-10 animate-bulb-glow" 
          strokeWidth={isHero ? 1.5 : 2}
          style={{ width: '1em', height: '1em' }}
        />
        <div className="absolute bottom-[10%] z-20">
          <GraduationCap className="text-white drop-shadow-md" style={{ width: '0.35em', height: '0.35em' }} />
        </div>
      </div>
      <span className="text-white">GHT</span>
      <span className="bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent">PATH</span>
    </div>
  );
};

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { notify } = useNotification();
  const isSelected = (path: string) => pathname === path;

  const links = [
    { name: 'HOME', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/testimonials' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 px-6 md:px-10 py-4 flex items-center justify-between bg-black/70 backdrop-blur-2xl border-b border-white/5">
        <div className="flex items-center gap-2">
          <Link to="/"><LogoText size="sm" /></Link>
          <div className="hidden lg:block h-3 w-px bg-white/10 mx-3"></div>
          <span className="hidden lg:block text-[7px] font-black uppercase tracking-[0.2em] text-slate-500">ICT & Business Ventures</span>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-6 font-bold uppercase tracking-widest text-[9px]">
            {links.map((link) => (
              <Link key={link.path} to={link.path} className={`${isSelected(link.path) ? 'text-brand-cyan' : 'text-slate-400'} hover:text-white transition-colors`}>{link.name}</Link>
            ))}
          </div>
          
          <div className="flex items-center gap-5 text-slate-400 border-l border-white/10 pl-10">
            <button onClick={() => notify("No new notifications")} className="hover:text-white transition-colors"><Bell className="w-4 h-4" /></button>
            <button onClick={() => notify("Favorites coming soon")} className="hover:text-white transition-colors"><Heart className="w-4 h-4" /></button>
            <Link to="/services" className="hover:text-white transition-colors"><ShoppingCart className="w-4 h-4" /></Link>
            <Link to={user ? "/portal/dashboard" : "/auth"} className="bg-brand-blue text-white px-6 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-md shadow-blue-500/10">
              {user ? 'Dashboard' : 'Sign In'}
            </Link>
          </div>
        </div>

        <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-white">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col p-8 animate-fade-in lg:hidden">
          <div className="flex items-center justify-between mb-12">
            <LogoText size="sm" />
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white">
              <X className="w-7 h-7" />
            </button>
          </div>
          <div className="flex flex-col gap-8">
            {links.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsMobileMenuOpen(false)} className={`text-4xl font-bebas uppercase tracking-wider ${isSelected(link.path) ? 'text-brand-cyan' : 'text-white'}`}>{link.name}</Link>
            ))}
            <Link to={user ? "/portal/dashboard" : "/auth"} onClick={() => setIsMobileMenuOpen(false)} className="mt-6 bg-brand-blue text-white py-5 rounded-xl text-center font-black uppercase tracking-[0.2em]">
              {user ? 'Dashboard' : 'Sign In'}
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

const HomePage = () => {
  return (
    <div className="animate-fade-in">
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-yellow/5 blur-[120px] rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-6xl space-y-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[8px] font-black uppercase tracking-[0.2em] text-brand-yellow">
            <Zap className="w-2.5 h-2.5 fill-brand-yellow" /> Empowering Nigerian Excellence
          </div>

          <div className="flex flex-col items-center -space-y-2">
            <LogoText size="lg" isHero={true} />
            <h2 className="text-3xl md:text-5xl lg:text-5xl font-bebas text-slate-500 uppercase tracking-[0.1em]">ICT & Business Ventures</h2>
          </div>

          <div className="space-y-3">
            <p className="text-lg md:text-2xl text-slate-400 italic font-light">
              "Lighting your way to <span className="text-white border-b border-brand-yellow pb-0.5 font-bold not-italic">educational success</span>"
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6">
            <Link to="/services" className="px-12 py-5 bg-white text-slate-950 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] transition-all hover:scale-105 hover:shadow-xl">Explore Services</Link>
            <Link to="/auth" className="px-12 py-5 border border-white/10 text-white rounded-xl font-black text-[11px] uppercase tracking-[0.2em] transition-all hover:bg-white/5">Quick Access</Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-brand-cyan font-black uppercase tracking-widest text-[10px]">Our Commitment</span>
              <h3 className="text-5xl font-bebas text-white">We Solve The <span className="text-gradient">Tough Parts</span></h3>
            </div>
            <p className="text-lg text-slate-400 font-light leading-relaxed">
              Handling JAMB profiles, NYSC mobilization, or CAC business registrations shouldn't be a nightmare. 
              We've spent years perfecting the process so you can get your documents and registrations done correctly, the first time.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-3xl font-bebas text-brand-yellow">12-24 HRS</p>
                <p className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Rapid Document Retrieval</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bebas text-brand-cyan">10K+</p>
                <p className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Successful Registrations</p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-brand-blue/10 blur-[60px] rounded-full group-hover:bg-brand-blue/20 transition-all"></div>
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070" 
              className="rounded-[2.5rem] border border-white/5 relative z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              alt="ICT Work" 
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSub = async (e: any) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (isLogin) {
      await login(email, 'pass');
      navigate('/portal/dashboard');
    } else {
      await register(e.target.name.value, email);
      navigate('/portal/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-black pt-24">
      <div className="w-full max-w-sm space-y-10">
        <div className="text-center space-y-1">
          <h2 className="text-5xl font-bebas text-white uppercase tracking-wider">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Join our educational portal today</p>
        </div>
        <form onSubmit={handleSub} className="glass-card p-10 rounded-[2.5rem] space-y-6 border-white/5">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase text-slate-500 ml-2">Full Name</label>
              <input name="name" type="text" required className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl text-white outline-none focus:border-brand-cyan text-sm" placeholder="John Doe" />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2">Email Address</label>
            <input name="email" type="email" required className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl text-white outline-none focus:border-brand-cyan text-sm" placeholder="you@example.com" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-500 ml-2">Password</label>
            <input name="password" type="password" required className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl text-white outline-none focus:border-brand-cyan text-sm" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full py-5 bg-white text-slate-950 rounded-xl font-black uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all shadow-xl text-[11px]">
            {isLogin ? 'Sign In' : 'Register Now'}
          </button>
        </form>
        <p className="text-center text-[9px] font-black uppercase tracking-widest text-slate-500">
          {isLogin ? "New user?" : "Already have an account?"} 
          <button onClick={() => setIsLogin(!isLogin)} className="text-brand-cyan ml-2 hover:underline">{isLogin ? 'Sign Up' : 'Log In'}</button>
        </p>
      </div>
    </div>
  );
};

const PortalWrapper = ({ children }: { children?: ReactNode }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isVault = location.pathname.includes('vault');
  const isDash = location.pathname.includes('dashboard');

  return (
    <div className="min-h-screen bg-black flex pt-20">
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/5 p-8 gap-8 bg-black">
        <div className="space-y-3">
          <p className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Main Menu</p>
          <Link to="/portal/dashboard" className={`flex items-center gap-4 py-3.5 px-5 rounded-xl text-sm transition-all ${isDash ? 'bg-white/5 text-white font-bold' : 'text-slate-500 hover:text-white'}`}>
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>
          <Link to="/portal/vault" className={`flex items-center gap-4 py-3.5 px-5 rounded-xl text-sm transition-all ${isVault ? 'bg-white/5 text-white font-bold' : 'text-slate-500 hover:text-white'}`}>
            <ShieldCheck className="w-4 h-4" /> Documents
          </Link>
          <Link to="/services" className="flex items-center gap-4 py-3.5 px-5 rounded-xl text-slate-500 hover:text-white transition-all text-sm">
            <ShoppingBag className="w-4 h-4" /> New Request
          </Link>
          <Link to="/portal/pricing" className="flex items-center gap-4 py-3.5 px-5 rounded-xl text-slate-500 hover:text-white transition-all text-sm">
            <Activity className="w-4 h-4" /> Quote Builder
          </Link>
        </div>
        <div className="mt-auto pt-8 border-t border-white/5 flex flex-col items-center gap-4">
          <div className="w-14 h-14 bg-brand-cyan rounded-full flex items-center justify-center font-black text-slate-950 text-lg">
            {user?.name.charAt(0)}
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-white">{user?.name}</p>
            <p className="text-[9px] text-slate-500 font-bold uppercase">{user?.role}</p>
          </div>
          <button onClick={logout} className="mt-2 flex items-center gap-2 text-red-500 text-[9px] font-black uppercase tracking-widest hover:text-red-400">
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </aside>
      <main className="flex-grow overflow-y-auto bg-black">{children}</main>
    </div>
  );
};

const ProtectedRoute = ({ children, adminOnly = false }: { children?: ReactNode, adminOnly?: boolean }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/portal/dashboard" />;
  return <>{children}</>;
};

const Footer = () => {
  const { notify } = useNotification();
  return (
    <footer className="px-10 py-16 bg-black border-t border-white/5 text-center">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-10">
        <LogoText size="md" />
        <div className="flex gap-8">
          <a href="https://www.facebook.com/share/1AUUiZmT6F/" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-white transition-colors cursor-pointer"><Facebook className="w-5 h-5" /></a>
          <button onClick={() => notify("Twitter link coming soon")} className="text-slate-600 hover:text-white transition-colors cursor-pointer"><Twitter className="w-5 h-5" /></button>
          <button onClick={() => notify("Instagram link coming soon")} className="text-slate-600 hover:text-white transition-colors cursor-pointer"><Instagram className="w-5 h-5" /></button>
          <a href="https://tiktok.com/@lightpath.ict" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-white transition-colors cursor-pointer">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.3-.14-.07-.26-.14-.38-.22V14.5a6.5 6.5 0 01-12.87 1.75c-.32-1.74-.03-3.58.82-5.11a6.49 6.49 0 018.66-3.13c.03-.68.03-1.37.03-2.05v-5.88c-1.31.02-2.61.02-3.91.02z" />
            </svg>
          </a>
          {/* Use MessageCircle for WhatsApp links */}
          <a href="https://wa.me/message/UHQMDCD64VWJO1" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-white transition-colors cursor-pointer">
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
        <div className="pt-8 border-t border-white/5 w-full">
          <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-800">
            © 2024 LightPath ICT & Business Ventures • Professionalism Guaranteed • Ibadan, NG
          </p>
        </div>
      </div>
    </footer>
  );
};

const AuthProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(INITIAL_USERS);

  const login = async (email: string, pass: string) => {
    if (email === 'ayomiict@gmail.com') {
      setUser(INITIAL_USERS[0]);
      return true;
    }
    const fakeUser: User = { id: 'U-123', name: 'Demo Student', email, role: 'user', joinedAt: '2024', status: 'active' };
    setUser(fakeUser);
    return true;
  };

  const register = async (name: string, email: string) => {
    setUser({ id: 'U-' + Math.random(), name, email, role: 'user', joinedAt: '2024', status: 'active' });
    return true;
  };

  const logout = () => setUser(null);
  const resetPassword = async () => true;

  return (
    <AuthContext.Provider value={{ user, users: allUsers, login, register, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

const NotificationProvider = ({ children }: { children?: ReactNode }) => {
  const [message, setMessage] = useState<string | null>(null);

  const notify = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      {message && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] animate-bounce-in pointer-events-none">
          <div className="bg-slate-900 border border-white/10 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></div>
            <p className="text-[10px] font-black uppercase tracking-widest text-white">{message}</p>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  );
};

// --- Missing Content Pages ---
const AboutPage = () => (
  <div className="pt-32 pb-16 px-8 max-w-4xl mx-auto space-y-12">
    <h1 className="text-6xl font-bebas text-center">About <span className="text-gradient">LightPath</span></h1>
    <div className="glass-card p-12 rounded-[3rem] space-y-6">
      <p className="text-lg text-slate-300 leading-relaxed font-light">
        LightPath ICT & Business Ventures is Nigeria's leading digital pathfinder for educational and professional milestones. 
        Founded on the principles of efficiency and integrity, we bridge the gap between complex government portals and the everyday user.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-white/5">
        <div className="space-y-2">
          <h4 className="text-brand-cyan font-black uppercase tracking-widest text-xs">Our Vision</h4>
          <p className="text-slate-400 text-sm italic">"To be the most trusted name in Nigerian digital service provision."</p>
        </div>
        <div className="space-y-2">
          <h4 className="text-brand-yellow font-black uppercase tracking-widest text-xs">Our Values</h4>
          <p className="text-slate-400 text-sm italic">"Speed, Accuracy, and Candidate-First support."</p>
        </div>
      </div>
      <p className="text-lg text-slate-300 leading-relaxed font-light">
        Our mission is to simplify registrations like JAMB, WAEC, NECO, and NYSC, ensuring that every candidate has a smooth journey toward their future. 
        We also provide expert business registration services with the CAC, helping entrepreneurs launch their dreams legally and professionally.
      </p>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="pt-32 pb-16 px-8 max-w-6xl mx-auto space-y-12 text-center animate-fade-in">
    <div className="space-y-4">
      <h1 className="text-6xl md:text-8xl font-bebas">GET IN <span className="text-gradient">TOUCH</span></h1>
      <p className="text-slate-500 uppercase tracking-widest font-black text-[10px]">Your gateway to professional educational & business support.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left mt-16">
      {/* Office Address */}
      <div className="glass-card p-10 rounded-[2.5rem] space-y-6 border-white/5 group hover:border-brand-cyan transition-all flex flex-col h-full">
        <div className="w-14 h-14 bg-brand-cyan/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-cyan transition-colors">
          <MapPin className="w-7 h-7 text-brand-cyan group-hover:text-black" />
        </div>
        <div className="space-y-3 flex-grow">
          <h3 className="text-3xl font-bebas text-white">OFFICE ADDRESS</h3>
          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            Surulere Street,Poly Road, Bembo, Sango, <br/>
            Ibadan, Oyo State.
          </p>
        </div>
      </div>
      
      {/* Phone Support */}
      <div className="glass-card p-10 rounded-[2.5rem] space-y-6 border-white/5 group hover:border-brand-purple transition-all flex flex-col h-full">
        <div className="w-14 h-14 bg-brand-purple/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-purple transition-colors">
          <Phone className="w-7 h-7 text-brand-purple group-hover:text-black" />
        </div>
        <div className="space-y-3 flex-grow">
          <h3 className="text-3xl font-bebas text-white">DIRECT CALLS</h3>
          <div className="space-y-2">
            <a href="tel:+2349157756235" className="block text-slate-300 hover:text-white font-bold text-sm transition-colors">+234 915 775 6235</a>
            <a href="tel:+2348108457872" className="block text-slate-300 hover:text-white font-bold text-sm transition-colors">+234 810 845 7872</a>
            <a href="tel:+2348164702217" className="block text-slate-300 hover:text-white font-bold text-sm transition-colors">+234 816 470 2217</a>
          </div>
        </div>
      </div>

      {/* Online Hours */}
      <div className="glass-card p-10 rounded-[2.5rem] space-y-6 border-white/5 group hover:border-brand-yellow transition-all flex flex-col h-full">
        <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-yellow transition-colors">
          <Clock className="w-7 h-7 text-brand-yellow group-hover:text-black" />
        </div>
        <div className="space-y-3 flex-grow">
          <h3 className="text-3xl font-bebas text-white">OPERATING HOURS</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs border-b border-white/5 pb-1">
              <span className="text-slate-500 font-bold uppercase tracking-tighter">WEEKDAYS</span>
              <span className="text-slate-300 font-bold">8AM — 7PM</span>
            </div>
            <div className="flex justify-between text-xs border-b border-white/5 pb-1">
              <span className="text-slate-500 font-bold uppercase tracking-tighter">SATURDAY</span>
              <span className="text-slate-300 font-bold">9:30AM — 6PM</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 font-bold uppercase tracking-tighter">SUNDAY</span>
              <span className="text-brand-yellow font-bold">ONLINE ONLY</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Secondary Contact Row */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      {/* Email Support */}
      <div className="glass-card p-10 rounded-[2.5rem] space-y-6 border-white/5 group hover:border-brand-blue transition-all">
        <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-blue transition-colors">
          <Mail className="w-7 h-7 text-brand-blue group-hover:text-black" />
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-bebas text-white">EMAIL US</h3>
          <a href="mailto:lightpathict@gmail.com" className="text-slate-400 hover:text-brand-blue transition-colors font-bold text-sm">lightpathict@gmail.com</a>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="glass-card p-10 rounded-[2.5rem] space-y-6 border-white/5 group hover:border-brand-orange transition-all">
        <div className="w-14 h-14 bg-brand-orange/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-orange transition-colors">
          <Smartphone className="w-7 h-7 text-brand-orange group-hover:text-black" />
        </div>
        <div className="space-y-4">
          <h3 className="text-3xl font-bebas text-white">SOCIAL PROFILES</h3>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.facebook.com/share/1AUUiZmT6F/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black uppercase text-slate-300 hover:bg-brand-blue hover:text-white transition-all">
              <Facebook className="w-4 h-4" /> Facebook
            </a>
            <a href="https://tiktok.com/@lightpath.ict" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black uppercase text-slate-300 hover:bg-black hover:text-white transition-all border border-transparent hover:border-white/10">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.3-.14-.07-.26-.14-.38-.22V14.5a6.5 6.5 0 01-12.87 1.75c-.32-1.74-.03-3.58.82-5.11a6.49 6.49 0 018.66-3.13c.03-.68.03-1.37.03-2.05v-5.88c-1.31.02-2.61.02-3.91.02z" />
              </svg>
              TikTok
            </a>
            {/* Use MessageCircle for WhatsApp links */}
            <a href="https://wa.me/message/UHQMDCD64VWJO1" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-brand-cyan/20 rounded-xl text-[10px] font-black uppercase text-brand-cyan hover:bg-brand-cyan hover:text-black transition-all">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const App = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notify } = useNotification();

  const handleAddToCart = (service: Service) => {
    if (user) {
      notify(`${service.name} requested!`);
      navigate('/portal/dashboard');
    } else {
      notify("Please sign in to request services");
      navigate('/auth');
    }
  };

  return (
    <div className="relative z-10 min-h-screen bg-black text-white">
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<div className="pt-32 pb-16 px-8 max-w-6xl mx-auto"><ServiceCatalog onAddToCart={handleAddToCart} /></div>} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/testimonials" element={<div className="pt-32 pb-16 px-8 max-w-6xl mx-auto">
          <h1 className="text-6xl font-bebas text-center mb-12">Client <span className="text-gradient">Reviews</span></h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="p-8 glass-card rounded-[2.5rem] space-y-4 hover:border-brand-yellow transition-all">
                <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-brand-yellow fill-brand-yellow" />)}</div>
                <p className="text-slate-300 italic text-sm leading-relaxed">"{t.text}"</p>
                <p className="text-[9px] font-black uppercase text-slate-500">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/portal" element={<Navigate to="/portal/dashboard" />} />
        <Route path="/portal/dashboard" element={<ProtectedRoute><PortalWrapper><UserDashboard /></PortalWrapper></ProtectedRoute>} />
        <Route path="/portal/vault" element={<ProtectedRoute><PortalWrapper><DocumentVault /></PortalWrapper></ProtectedRoute>} />
        <Route path="/portal/pricing" element={<ProtectedRoute><PortalWrapper><PricingCalculator /></PortalWrapper></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><PortalWrapper><AdminDashboard /></PortalWrapper></ProtectedRoute>} />
      </Routes>
      <Footer />
      <AIChatbot />
    </div>
  );
};

const Root = () => (
  <AuthProvider>
    <NotificationProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </NotificationProvider>
  </AuthProvider>
);

export default Root;
