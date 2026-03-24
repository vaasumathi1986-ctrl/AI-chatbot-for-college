import React from 'react';
import { Bell, Megaphone, Calendar, Clock, Tag, MoreVertical, Plus, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

const AnnouncementsView: React.FC = () => {
  const announcements = [
    { id: 'ANN-001', title: 'Annual Cultural Fest 2026', content: 'We are excited to announce the dates for our annual cultural fest "Euphoria 2026". Registrations for various events are now open.', date: 'Mar 20, 2026', time: '10:30 AM', category: 'Events', priority: 'high', author: 'Cultural Committee' },
    { id: 'ANN-002', title: 'Mid-Semester Examination Schedule', content: 'The mid-semester examination schedule for all departments has been published. Please check the academics section for details.', date: 'Mar 18, 2026', time: '02:15 PM', category: 'Academic', priority: 'critical', author: 'Exam Cell' },
    { id: 'ANN-003', title: 'Library Timings Update', content: 'The central library will remain open until 10:00 PM starting next week to support students preparing for upcoming exams.', date: 'Mar 15, 2026', time: '09:00 AM', category: 'Facility', priority: 'normal', author: 'Librarian' },
    { id: 'ANN-004', title: 'Guest Lecture: AI in Healthcare', content: 'Join us for an insightful guest lecture by Dr. Alan Turing on the applications of Artificial Intelligence in modern healthcare.', date: 'Mar 12, 2026', time: '11:45 AM', category: 'Workshop', priority: 'normal', author: 'CS Department' },
  ];

  const categories = ['All', 'Academic', 'Events', 'Facility', 'Workshop', 'Sports'];

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Announcements</h1>
          <p className="text-slate-900 dark:text-slate-400 mt-1 font-medium">Stay updated with the latest news and events from across the campus.</p>
        </div>
        <button 
          onClick={() => toast.info("Opening announcement creator...")}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-bg text-white font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20"
        >
          <Plus className="w-5 h-5" />
          Create Announcement
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0 w-full md:w-auto">
          {categories.map((cat, idx) => (
            <button
              key={cat}
              onClick={() => toast.info(`Filtering by ${cat}`)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                idx === 0 
                  ? 'accent-bg text-white shadow-lg shadow-indigo-500/20' 
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 font-bold hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-900" />
          <input 
            type="text" 
            placeholder="Search news..." 
            className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {announcements.map((ann, idx) => (
          <motion.div
            key={ann.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all group relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 rounded-full blur-3xl opacity-10 ${
              ann.priority === 'critical' ? 'bg-rose-500' : ann.priority === 'high' ? 'bg-amber-500' : 'bg-indigo-500'
            }`} />
            
            <div className="flex items-start justify-between mb-4 relative z-10">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl ${
                  ann.priority === 'critical' ? 'bg-rose-500 text-white shadow-rose-500/20' : 
                  ann.priority === 'high' ? 'bg-amber-500 text-white shadow-amber-500/20' : 
                  'bg-indigo-500 text-white shadow-indigo-500/20'
                } shadow-lg`}>
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                      ann.category === 'Academic' ? 'bg-blue-500/10 text-blue-500' : 
                      ann.category === 'Events' ? 'bg-purple-500/10 text-purple-500' : 
                      'bg-emerald-500/10 text-emerald-500'
                    }`}>
                      {ann.category}
                    </span>
                    {ann.priority === 'critical' && (
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-rose-500 text-white">
                        Urgent
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1 group-hover:text-indigo-500 transition-colors">{ann.title}</h3>
                </div>
              </div>
              <button 
                onClick={() => toast.info(`More options for announcement: ${ann.title}`)}
                className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors text-slate-400"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-sm text-slate-900 dark:text-slate-400 leading-relaxed mb-6 relative z-10 font-medium">
              {ann.content}
            </p>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 relative z-10">
              <div className="flex items-center gap-4 text-xs text-slate-900 font-bold">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {ann.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {ann.time}
                </div>
              </div>
              <div className="text-xs font-bold text-slate-900">
                By {ann.author}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementsView;
