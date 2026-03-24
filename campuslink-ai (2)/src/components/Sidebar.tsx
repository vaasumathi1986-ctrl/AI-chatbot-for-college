import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  CreditCard, 
  Calendar, 
  Users, 
  Bell, 
  Settings,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { UserRole } from '../types';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab }) => {
  const studentItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'academics', icon: BookOpen, label: 'Academics' },
    { id: 'fees', icon: CreditCard, label: 'Fees' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
  ];

  const staffItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'records', icon: Users, label: 'Student Records' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
    { id: 'announcements', icon: Bell, label: 'Announcements' },
  ];

  const menuItems = role === 'student' ? studentItems : staffItems;

  return (
    <div className="sidebar w-64 h-screen flex flex-col border-r border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-black p-4 transition-all duration-300">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 rounded-xl accent-bg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight">
          CampusLink <span className="accent-text">AI</span>
        </span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 ${
              activeTab === item.id 
                ? 'accent-bg text-white shadow-lg shadow-indigo-500/20' 
                : 'text-slate-900 font-bold hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none'
            }`}
          >
            <item.icon className="w-6 h-6 shrink-0" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-2">
        <button 
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 ${
            activeTab === 'settings' 
              ? 'accent-bg text-white shadow-lg shadow-indigo-500/20' 
              : 'text-slate-900 font-bold hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none'
          }`}
        >
          <Settings className="w-6 h-6 shrink-0" />
          <span className="font-medium">Settings</span>
        </button>

        <button 
          onClick={() => toast.error("Logging out...")}
          className="w-full flex items-center gap-3 p-3 rounded-2xl text-rose-500 hover:bg-white dark:hover:bg-rose-900/20 border border-transparent hover:border-rose-200 dark:hover:border-none transition-all"
        >
          <LogOut className="w-6 h-6 shrink-0" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
