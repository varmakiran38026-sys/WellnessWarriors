
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { HashRouter, Routes, Route, Link, useLocation } = ReactRouterDOM as any;

import { 
  LayoutDashboard, 
  Dumbbell, 
  Utensils, 
  LineChart, 
  UserCircle, 
  MessageSquare,
  Trophy,
  Moon,
  Sun,
  LogOut,
  Key,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  FileText,
  Skull,
  HeartPulse
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import Workouts from './components/Workouts';
import Nutrition from './components/Nutrition';
import Progress from './components/Progress';
import Profile from './components/Profile';
import HealthAssessment from './components/HealthAssessment';
import AICoach from './components/AICoach';
import ReportAnalyzer from './components/ReportAnalyzer';
import { UserProfile } from './types';

const ApiKeyGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      try {
        const selected = await (window as any).aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } catch (e) {
        setHasKey(false);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    try {
      await (window as any).aistudio.openSelectKey();
      setHasKey(true);
    } catch (e) {
      console.error("Failed to open key selector", e);
    }
  };

  if (hasKey === null) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <RefreshCw className="animate-spin text-primary-500" size={32} />
    </div>
  );

  if (!hasKey) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden text-center">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-12 rounded-[3rem] shadow-2xl relative z-10 space-y-8">
          <div className="w-20 h-20 bg-gradient-to-tr from-primary-600 to-accent rounded-3xl flex items-center justify-center mx-auto">
            <ShieldCheck className="text-white" size={40} />
          </div>
          <h1 className="text-3xl font-black text-white">AROMI Authorization</h1>
          <p className="text-slate-400 text-sm">Please link your API key to access real-time coaching, habit auditing, and medical analysis.</p>
          <button onClick={handleSelectKey} className="w-full py-4 bg-primary-600 text-white font-black rounded-2xl shadow-xl shadow-primary-600/30 hover:bg-primary-500 transition-colors">
            Link API Key
          </button>
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="block text-xs text-slate-500 underline">GCP Billing Documentation</a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

const NavLink = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link
    to={to}
    className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
      active 
        ? 'bg-primary-600 text-white shadow-xl shadow-primary-600/40' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-bold text-xs uppercase tracking-widest">{label}</span>
  </Link>
);

const AppContent = () => {
  const location = useLocation();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('arogya_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const handleAssessmentComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('arogya_user_profile', JSON.stringify(profile));
  };

  if (!userProfile && location.pathname !== '/assessment') {
    return <HealthAssessment onComplete={handleAssessmentComplete} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="w-72 border-r border-slate-800 bg-slate-950 flex flex-col fixed h-full z-20 overflow-y-auto custom-scrollbar">
        <div className="p-10 space-y-4">
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-accent rounded-2xl blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-white/10">
                <HeartPulse className="text-primary-400" size={28} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter uppercase italic text-white leading-none">AROMI</span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">v3.5 Native AI</span>
            </div>
          </div>
          
          <div className="bg-primary-500/10 border border-primary-500/20 p-3 rounded-2xl">
            <p className="text-[10px] font-black text-primary-400 uppercase tracking-[0.18em] italic text-center leading-tight">
              Arogyame Maha Bhagyam
            </p>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4 ml-2">Main Terminal</div>
          <NavLink to="/" icon={LayoutDashboard} label="Core Status" active={location.pathname === '/'} />
          <NavLink to="/workouts" icon={Dumbbell} label="Bio-Kinetics" active={location.pathname === '/workouts'} />
          <NavLink to="/nutrition" icon={Utensils} label="Fuel Protocols" active={location.pathname === '/nutrition'} />
          
          <div className="h-4"></div>
          <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4 ml-2">Neural Ops</div>
          <NavLink to="/reports" icon={FileText} label="Vault Ingest" active={location.pathname === '/reports'} />
          <NavLink to="/ai-coach" icon={MessageSquare} label="Live Coach" active={location.pathname === '/ai-coach'} />
          <NavLink to="/progress" icon={LineChart} label="Evolution" active={location.pathname === '/progress'} />
        </nav>

        <div className="p-6 border-t border-slate-800 space-y-2">
          <NavLink to="/profile" icon={UserCircle} label="Bio Identity" active={location.pathname === '/profile'} />
          <button 
            onClick={() => {
              localStorage.removeItem('arogya_user_profile');
              window.location.reload();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-slate-500 hover:bg-red-900/20 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-bold text-xs uppercase tracking-widest">Deactivate</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-72 p-12 min-h-screen overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard profile={userProfile!} />} />
          <Route path="/workouts" element={<Workouts profile={userProfile!} />} />
          <Route path="/nutrition" element={<Nutrition profile={userProfile!} />} />
          <Route path="/reports" element={<ReportAnalyzer />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/ai-coach" element={<AICoach />} />
          <Route path="/profile" element={<Profile profile={userProfile!} onUpdate={setUserProfile} />} />
          <Route path="/assessment" element={<HealthAssessment onComplete={handleAssessmentComplete} />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <HashRouter>
    <ApiKeyGuard>
      <AppContent />
    </ApiKeyGuard>
  </HashRouter>
);

export default App;
