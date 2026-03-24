import React from 'react';
import { Clock, MapPin, User, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Course } from '../types';
import { motion } from 'motion/react';

const ScheduleView: React.FC = () => {
  const schedule: Course[] = [
    { id: '1', name: 'Machine Learning', time: '09:00 AM - 10:30 AM', room: 'Block B, 402', instructor: 'Dr. Sarah Johnson' },
    { id: '2', name: 'Cloud Computing', time: '11:00 AM - 12:30 PM', room: 'Lab 3, CS Dept', instructor: 'Prof. David Miller' },
    { id: '3', name: 'Lunch Break', time: '12:30 PM - 01:30 PM', room: 'Main Canteen', instructor: 'Self' },
    { id: '4', name: 'Database Systems', time: '01:30 PM - 03:00 PM', room: 'Block A, 105', instructor: 'Dr. Robert Chen' },
    { id: '5', name: 'Soft Skills', time: '03:15 PM - 04:45 PM', room: 'Seminar Hall 1', instructor: 'Ms. Emily White' },
  ];

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const [activeDay, setActiveDay] = React.useState('Mon');

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Interactive <span className="accent-text">Schedule</span></h1>
          <p className="text-slate-900 dark:text-slate-400 mt-1 font-medium">Plan your day and never miss a class.</p>
        </div>
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 backdrop-blur-xl p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeDay === day 
                  ? 'accent-bg text-white shadow-lg shadow-indigo-500/20' 
              : 'text-slate-900 font-bold hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-3 space-y-6">
          {schedule.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6 group"
            >
              <div className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full border-4 border-white dark:border-slate-900 z-10 ${
                  item.name === 'Lunch Break' ? 'bg-emerald-500' : 'accent-bg'
                }`} />
                <div className="flex-1 w-0.5 bg-slate-200 dark:bg-slate-800 group-last:hidden" />
              </div>
              <div className="flex-1 pb-8">
                <div className="bento-card hover:border-indigo-500/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold accent-text uppercase tracking-wider">
                        <Clock className="w-4 h-4" /> {item.time}
                      </div>
                      <h3 className="text-xl font-bold font-display">{item.name}</h3>
                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-1.5 text-sm text-slate-900 dark:text-slate-400 font-bold">
                          <MapPin className="w-4 h-4" /> {item.room}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-slate-900 dark:text-slate-400 font-bold">
                          <User className="w-4 h-4" /> {item.instructor}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-none text-xs font-bold hover:accent-bg hover:text-white transition-all">
                        View Details
                      </button>
                      {item.name !== 'Lunch Break' && (
                        <button className="px-4 py-2 rounded-xl accent-bg text-white text-xs font-bold shadow-lg shadow-indigo-500/20 hover:scale-105 transition-transform">
                          Join Class
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bento-card bg-indigo-500 text-white border-none shadow-2xl shadow-indigo-500/20">
            <CalendarIcon className="w-10 h-10 mb-4 opacity-80" />
            <h3 className="text-xl font-bold font-display mb-2">Upcoming Event</h3>
            <p className="text-indigo-100 text-sm mb-6">Annual Tech Symposium is happening this weekend. Don't forget to register!</p>
            <button className="w-full py-3 rounded-2xl bg-white text-indigo-500 font-bold hover:bg-slate-50 transition-colors">
              Register Now
            </button>
          </div>

          <div className="bento-card">
            <h3 className="text-lg font-bold font-display mb-4">Room Bookings</h3>
            <div className="space-y-3">
              {[
                { room: 'Seminar Hall 1', status: 'Booked', time: '2 PM' },
                { room: 'Lab 4', status: 'Available', time: 'Now' },
                { room: 'Conference Room', status: 'Booked', time: '4 PM' },
              ].map((room, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                  <div>
                    <p className="text-sm font-bold">{room.room}</p>
                    <p className="text-[10px] text-slate-900 font-bold">{room.time}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    room.status === 'Available' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                  }`}>
                    {room.status}
                  </span>
                </div>
              ))}
              <button className="w-full py-2.5 mt-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-900 hover:border-indigo-500 hover:text-indigo-500 transition-all text-xs font-bold">
                Book a Room
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;
