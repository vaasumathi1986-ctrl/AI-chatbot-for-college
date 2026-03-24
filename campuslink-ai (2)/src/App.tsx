import React, { useState, useEffect } from 'react';
import { UserRole, Theme, AccentColor, Language } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatPanel from './components/ChatPanel';
import ScheduleView from './components/ScheduleView';
import SettingsView from './components/SettingsView';
import AcademicsView from './components/AcademicsView';
import FeesView from './components/FeesView';
import RecordsView from './components/RecordsView';
import AnnouncementsView from './components/AnnouncementsView';
import ThemeToggle from './components/ThemeToggle';
import { Search, Bell, User, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>('student');
  const [theme, setTheme] = useState<Theme>('light');
  const [accent, setAccent] = useState<AccentColor>('indigo');
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isFeesPaid, setIsFeesPaid] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-accent', accent);
  }, [theme, accent]);

  const toggleRole = () => {
    const newRole = role === 'student' ? 'staff' : 'student';
    setRole(newRole);
    toast.success(`Switched to ${newRole === 'student' ? 'Student' : 'Staff'} Mode`, {
      description: `You are now viewing the ${newRole} dashboard.`,
      icon: <RefreshCw className="w-4 h-4 text-indigo-500" />,
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard role={role} setActiveTab={setActiveTab} isFeesPaid={isFeesPaid} />;
      case 'schedule':
        return <ScheduleView />;
      case 'settings':
        return <SettingsView />;
      case 'academics':
        return <AcademicsView />;
      case 'fees':
        return <FeesView isFeesPaid={isFeesPaid} setIsFeesPaid={setIsFeesPaid} />;
      case 'records':
        return <RecordsView />;
      case 'announcements':
        return <AnnouncementsView />;
      default:
        return (
          <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-3xl accent-bg mx-auto flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                <Search className="text-white w-10 h-10" />
              </div>
              <h2 className="text-2xl font-display font-bold">Section Under Development</h2>
              <p className="text-slate-500 max-w-xs mx-auto">We're working hard to bring you the {activeTab} features soon!</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-white dark:bg-[#020617] overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        role={role} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto no-scrollbar relative bg-white dark:bg-[#020617]">
        {/* Top Header */}
        <header className="sticky top-0 z-30 px-6 lg:px-10 py-4 flex items-center justify-between bg-white dark:bg-[#020617] border-b border-slate-200/50 dark:border-slate-800/50">
          <div className="input-container relative w-full max-w-md hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search classes, events, or students..." 
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 transition-all text-sm"
            />
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            {/* Role Switcher - Top Right */}
            <button 
              onClick={toggleRole}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:border-indigo-500/50 transition-all group"
            >
              <div className={`w-2 h-2 rounded-full ${role === 'student' ? 'bg-emerald-500' : 'bg-indigo-500'} group-hover:scale-125 transition-transform`} />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{role} Mode</span>
              <RefreshCw className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-500" />
            </button>
            
            <button 
              onClick={() => toast.info("No new notifications")}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:border-indigo-500/50 transition-all text-slate-500 relative"
            >
              <Bell className="w-6 h-6" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900" />
            </button>
            
            <ThemeToggle 
              theme={theme} 
              setTheme={setTheme} 
              accent={accent} 
              setAccent={setAccent} 
            />
            
            <button 
              onClick={() => setActiveTab('settings')}
              className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-1 shadow-sm hover:border-indigo-500/50 transition-all group"
            >
              <div className="w-full h-full rounded-xl accent-bg flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <User className="w-6 h-6" />
              </div>
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        {/* AI Chat Assistant */}
        <ChatPanel language={language} setLanguage={setLanguage} role={role} isFeesPaid={isFeesPaid} />
        
        <Toaster position="top-right" richColors />
      </main>
    </div>
  );
};

export default App;
