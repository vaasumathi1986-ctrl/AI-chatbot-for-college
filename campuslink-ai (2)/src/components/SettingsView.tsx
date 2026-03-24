import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Bell, 
  Globe, 
  Shield, 
  LogOut, 
  ChevronRight,
  CreditCard,
  Smartphone,
  Mail,
  ArrowLeft,
  Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

const SettingsView: React.FC = () => {
  const [selectedSetting, setSelectedSetting] = useState<string | null>(null);

  const settingsSections = [
    {
      title: 'Profile Settings',
      items: [
        { id: 'personal', icon: User, label: 'Personal Information', description: 'Update your name, photo, and bio', color: 'bg-indigo-500' },
        { id: 'email', icon: Mail, label: 'Email Preferences', description: 'Manage your primary and secondary emails', color: 'bg-emerald-500' },
      ]
    },
    {
      title: 'Security & Privacy',
      items: [
        { id: 'security', icon: Lock, label: 'Password & Security', description: 'Change password and enable 2FA', color: 'bg-rose-500' },
        { id: 'privacy', icon: Shield, label: 'Privacy Center', description: 'Control who can see your profile and data', color: 'bg-amber-500' },
      ]
    },
    {
      title: 'Application',
      items: [
        { id: 'notifications', icon: Bell, label: 'Notifications', description: 'Configure push and email alerts', color: 'bg-sky-500' },
        { id: 'language', icon: Globe, label: 'Language & Region', description: 'Set your preferred language and timezone', color: 'bg-violet-500' },
        { id: 'billing', icon: CreditCard, label: 'Billing & Payments', description: 'Manage your tuition fees and payment methods', color: 'bg-teal-500' },
      ]
    },
    {
      title: 'Devices',
      items: [
        { id: 'devices', icon: Smartphone, label: 'Connected Devices', description: 'Manage your active sessions and devices', color: 'bg-slate-500' },
      ]
    }
  ];

  const renderDetailView = () => {
    switch (selectedSetting) {
      case 'personal':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="w-24 h-24 rounded-3xl bg-indigo-500 flex items-center justify-center text-white text-3xl font-bold">
                JD
              </div>
              <div className="space-y-2">
                <button className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-bold hover:opacity-90 transition-all">
                  Change Photo
                </button>
                <button className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all ml-2">
                  Remove
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500">Student ID</label>
                <input type="text" defaultValue="STU-2026-001" disabled className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 outline-none text-slate-400 cursor-not-allowed" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-slate-500">Bio</label>
                <textarea rows={3} defaultValue="Computer Science student passionate about AI and UI/UX design." className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all" />
              </div>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white">Change Password</h4>
              <div className="space-y-4">
                <input type="password" placeholder="Current Password" className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all" />
                <input type="password" placeholder="New Password" className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all" />
                <input type="password" placeholder="Confirm New Password" className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all" />
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-emerald-500" />
                <div>
                  <p className="font-bold text-emerald-500">Two-Factor Authentication</p>
                  <p className="text-xs text-emerald-600/70">Add an extra layer of security to your account.</p>
                </div>
              </div>
              <button className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-bold">Enable</button>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <Smartphone className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Form Details for {selectedSetting}</h4>
              <p className="text-sm text-slate-500 max-w-xs">This section is populated with general configuration details for your account.</p>
            </div>
            <div className="w-full max-w-md space-y-3">
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-sm text-slate-500">Status</span>
                <span className="text-xs font-bold text-emerald-500 uppercase">Active</span>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-sm text-slate-500">Last Updated</span>
                <span className="text-xs font-bold text-slate-400 uppercase">2 hours ago</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-10">
      <AnimatePresence mode="wait">
        {!selectedSetting ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <header>
              <h1 className="text-3xl font-display font-bold tracking-tight">Settings</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account settings and preferences.</p>
            </header>

            <div className="space-y-8">
              {settingsSections.map((section, idx) => (
                <div key={section.title} className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 ml-1">{section.title}</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedSetting(item.id)}
                        className="flex items-center justify-between p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group text-left"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-2xl ${item.color} text-white shadow-lg shadow-${item.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                            <item.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">{item.label}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{item.description}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                <button 
                  onClick={() => toast.error("Logging out...")}
                  className="flex items-center gap-3 px-6 py-4 rounded-3xl bg-rose-500/10 text-rose-500 font-bold hover:bg-rose-500 hover:text-white transition-all w-full md:w-auto"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out of CampusLink
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8"
          >
            <button 
              onClick={() => setSelectedSetting(null)}
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-500 transition-colors font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Settings
            </button>

            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display font-bold tracking-tight">
                  {settingsSections.flatMap(s => s.items).find(i => i.id === selectedSetting)?.label}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  {settingsSections.flatMap(s => s.items).find(i => i.id === selectedSetting)?.description}
                </p>
              </div>
              <button 
                onClick={() => {
                  toast.success("Settings saved successfully!");
                  setSelectedSetting(null);
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-bg text-white font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </header>

            <div className="p-8 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              {renderDetailView()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SettingsView;
