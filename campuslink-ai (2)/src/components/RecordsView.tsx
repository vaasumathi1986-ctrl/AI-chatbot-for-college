import React from 'react';
import { Users, UserPlus, Search, Filter, MoreVertical, Mail, Phone, MapPin, GraduationCap, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

const RecordsView: React.FC = () => {
  const students = [
    { id: 'STU-2026-001', name: 'Alice Johnson', major: 'Computer Science', year: '3rd Year', email: 'alice.j@campuslink.edu', phone: '+91 98765 43210', status: 'active', photo: 'https://picsum.photos/seed/alice/100/100' },
    { id: 'STU-2026-002', name: 'Bob Smith', major: 'Mechanical Engineering', year: '2nd Year', email: 'bob.s@campuslink.edu', phone: '+91 98765 43211', status: 'active', photo: 'https://picsum.photos/seed/bob/100/100' },
    { id: 'STU-2026-003', name: 'Charlie Davis', major: 'Business Administration', year: '4th Year', email: 'charlie.d@campuslink.edu', phone: '+91 98765 43212', status: 'on-leave', photo: 'https://picsum.photos/seed/charlie/100/100' },
    { id: 'STU-2026-004', name: 'Diana Prince', major: 'Physics', year: '1st Year', email: 'diana.p@campuslink.edu', phone: '+91 98765 43213', status: 'active', photo: 'https://picsum.photos/seed/diana/100/100' },
    { id: 'STU-2026-005', name: 'Ethan Hunt', major: 'Cyber Security', year: '3rd Year', email: 'ethan.h@campuslink.edu', phone: '+91 98765 43214', status: 'active', photo: 'https://picsum.photos/seed/ethan/100/100' },
  ];

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Student Records</h1>
          <p className="text-slate-900 dark:text-slate-400 mt-1 font-medium">Manage and search student information across all departments.</p>
        </div>
        <button 
          onClick={() => toast.info("Opening student registration form...")}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-bg text-white font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20"
        >
          <UserPlus className="w-5 h-5" />
          Add New Student
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-900" />
          <input 
            type="text" 
            placeholder="Search by name, ID, or major..." 
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500 transition-all text-sm"
          />
        </div>
        <button 
          onClick={() => toast.info("Filter by department...")}
          className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 font-bold text-sm hover:border-indigo-500 transition-all"
        >
          <Filter className="w-5 h-5" />
          Department
        </button>
        <button 
          onClick={() => toast.info("Filter by academic year...")}
          className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 font-bold text-sm hover:border-indigo-500 transition-all"
        >
          <Calendar className="w-5 h-5" />
          Academic Year
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-900">Student</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-900">Major & Year</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-900">Contact</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-900">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {students.map((student, idx) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-white dark:hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img 
                        src={student.photo} 
                        alt={student.name} 
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">{student.name}</h4>
                        <p className="text-xs text-slate-900 font-bold">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{student.major}</span>
                      <span className="text-xs text-slate-900 font-bold">{student.year}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-slate-900 font-bold">
                        <Mail className="w-3 h-3" />
                        {student.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-900 font-bold">
                        <Phone className="w-3 h-3" />
                        {student.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                      student.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => toast.info(`More options for ${student.name}`)}
                      className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-700 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors text-slate-400"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-white dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <p className="text-sm text-slate-900 font-bold">Showing 5 of 1,240 students</p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => toast.info("Previous page")}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 hover:border-indigo-500 transition-all"
            >
              Previous
            </button>
            <button 
              onClick={() => toast.info("Next page")}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 hover:border-indigo-500 transition-all"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordsView;
