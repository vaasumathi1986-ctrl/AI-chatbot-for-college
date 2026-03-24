import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronRight,
  ArrowUpRight,
  Bell,
  Search as SearchIcon,
  Filter
} from 'lucide-react';
import { UserRole, StudentRecord } from '../types';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { InternalMarkCalculator, StaffAttendanceManager } from './InteractiveModules';
import { toast } from 'sonner';

interface DashboardProps {
  role: UserRole;
  setActiveTab: (tab: string) => void;
  isFeesPaid: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ role, setActiveTab, isFeesPaid }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const gpaData = [
    { month: 'Jan', gpa: 3.2 },
    { month: 'Feb', gpa: 3.4 },
    { month: 'Mar', gpa: 3.5 },
    { month: 'Apr', gpa: 3.8 },
    { month: 'May', gpa: 3.7 },
    { month: 'Jun', gpa: 3.9 },
  ];

  const attendanceData = [
    { name: 'Mon', value: 95 },
    { name: 'Tue', value: 88 },
    { name: 'Wed', value: 92 },
    { name: 'Thu', value: 85 },
    { name: 'Fri', value: 90 },
  ];

  const studentStats = [
    { label: 'GPA', value: '3.8', icon: TrendingUp, color: 'emerald' },
    { label: 'Attendance', value: '92%', icon: Users, color: 'indigo' },
    { label: 'Pending Fees', value: isFeesPaid ? '₹0' : '₹50,000', icon: CreditCard, color: isFeesPaid ? 'emerald' : 'rose' },
  ];

  const staffStats = [
    { label: 'Students', value: '1,240', icon: Users, color: 'indigo' },
    { label: 'Avg Attendance', value: '88%', icon: TrendingUp, color: 'emerald' },
    { label: 'Announcements', value: '12', icon: Bell, color: 'rose' },
  ];

  const stats = role === 'student' ? studentStats : staffStats;

  const allRecords: StudentRecord[] = [
    { id: '1', name: 'Arun Kumar', gpa: 3.9, attendance: 95, lastActive: '2 mins ago' },
    { id: '2', name: 'Priya Dharshini', gpa: 3.7, attendance: 88, lastActive: '10 mins ago' },
    { id: '3', name: 'Sanjay Ram', gpa: 3.5, attendance: 92, lastActive: '1 hour ago' },
    { id: '4', name: 'Deepika S.', gpa: 3.8, attendance: 90, lastActive: '5 mins ago' },
    { id: '5', name: 'Vijay K.', gpa: 3.2, attendance: 82, lastActive: '3 hours ago' },
  ];

  const filteredRecords = useMemo(() => {
    return allRecords.filter(r => 
      r.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleJoinClass = () => {
    toast.success("Connecting to Advanced Machine Learning session...");
  };

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">
            Welcome back, <span className="accent-text">User</span>
          </h1>
          <p className="text-slate-900 dark:text-slate-400 mt-1 font-medium">Here's what's happening on campus today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                <img src={`https://picsum.photos/seed/${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
          <button 
            onClick={() => toast.info("No new notifications")}
            className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500 transition-all"
          >
            <Bell className="w-5 h-5 text-slate-900" />
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bento-card group cursor-pointer"
            onClick={() => {
              if (stat.label === 'Pending Fees') {
                setActiveTab('fees');
              } else if (stat.label === 'GPA' || stat.label === 'Attendance') {
                setActiveTab('academics');
              } else {
                toast.info(`Viewing detailed ${stat.label} report`);
              }
            }}
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl bg-${stat.color}-500/10 text-${stat.color}-500 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-400">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Module based on Role */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          {role === 'student' ? <InternalMarkCalculator /> : <StaffAttendanceManager />}
        </motion.div>

        {/* Performance Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bento-card lg:col-span-2 min-h-[350px] flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold font-display">Academic Performance</h3>
              <p className="text-xs font-bold text-slate-900">GPA Trend over the last 6 months</p>
            </div>
            <select className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-none rounded-xl px-3 py-1.5 text-xs font-bold outline-none">
              <option>Semester 1</option>
              <option>Semester 2</option>
            </select>
          </div>
          <div className="flex-1 w-full h-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gpaData}>
                <defs>
                  <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8' }}
                  domain={[0, 4]}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(8px)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="gpa" 
                  stroke="#4f46e5" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorGpa)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Attendance Bar Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bento-card flex flex-col"
        >
          <h3 className="text-xl font-bold font-display mb-6">Weekly Attendance</h3>
          <div className="flex-1 w-full h-full min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[10, 10, 10, 10]}>
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value > 90 ? '#10b981' : '#4f46e5'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 rounded-2xl bg-white dark:bg-indigo-500/5 border border-indigo-500/10 shadow-sm">
            <p className="text-xs font-bold text-slate-900">Average Attendance</p>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xl font-bold">90.4%</span>
              <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +2.4%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Next Class */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bento-card lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-display">Next Class</h3>
            <button className="text-sm font-medium accent-text hover:underline flex items-center gap-1">
              View Schedule <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-2xl overflow-hidden relative group">
              <img 
                src="https://picsum.photos/seed/campus/400/400" 
                alt="Classroom" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <div className="flex items-center gap-2 text-white text-xs font-medium">
                  <MapPin className="w-3 h-3" /> Block B, Room 402
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h4 className="text-2xl font-bold">Advanced Machine Learning</h4>
                <p className="text-slate-900 dark:text-slate-400 font-medium">Dr. Sarah Johnson</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-500 text-sm font-medium">
                  <Clock className="w-4 h-4" /> 10:30 AM - 12:00 PM
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 text-sm font-medium">
                  <Calendar className="w-4 h-4" /> Today
                </div>
              </div>
              <button 
                onClick={handleJoinClass}
                className="w-full accent-bg text-white py-3 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 hover:scale-[1.02] transition-transform active:scale-95"
              >
                Join Online Session
              </button>
            </div>
          </div>
        </motion.div>

        {/* Announcements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="bento-card"
        >
          <h3 className="text-xl font-bold font-display mb-6">Announcements</h3>
          <div className="space-y-4">
            {[
              { title: 'Semester Exams', date: 'Starts Mar 25', type: 'urgent' },
              { title: 'Campus Hackathon', date: 'Apr 12-14', type: 'event' },
              { title: 'Library Renovation', date: 'Ongoing', type: 'info' },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold group-hover:accent-text transition-colors">{item.title}</h4>
                  <span className={`w-2 h-2 rounded-full ${
                    item.type === 'urgent' ? 'bg-rose-500' : 
                    item.type === 'event' ? 'bg-indigo-500' : 'bg-emerald-500'
                  }`} />
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-400">{item.date}</p>
              </div>
            ))}
            <button 
              onClick={() => toast.info("Opening full announcements list...")}
              className="w-full py-3 rounded-2xl border border-dashed border-slate-400 dark:border-slate-700 text-slate-900 hover:border-indigo-500 hover:text-indigo-500 transition-all text-sm font-bold"
            >
              View All Announcements
            </button>
          </div>
        </motion.div>

        {/* Searchable Student Records */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="bento-card lg:col-span-3"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold font-display">
                {role === 'staff' ? 'Student Records' : 'Grade History'}
              </h3>
              <p className="text-xs font-bold text-slate-900">Manage and track academic progress</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-900" />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-none outline-none text-sm w-full md:w-64 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
              <button 
                onClick={() => toast.info("Filter options coming soon...")}
                className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-none text-slate-900 hover:accent-bg hover:text-white transition-all"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-900 dark:text-slate-400 text-sm font-bold">
                  <th className="pb-4 font-medium">Name</th>
                  <th className="pb-4 font-medium">GPA</th>
                  <th className="pb-4 font-medium">Attendance</th>
                  <th className="pb-4 font-medium">Last Active</th>
                  <th className="pb-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredRecords.map((student) => (
                  <tr key={student.id} className="group hover:bg-white dark:hover:bg-slate-800/20 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <img src={`https://picsum.photos/seed/${student.id}/100/100`} alt="" referrerPolicy="no-referrer" />
                        </div>
                        <span className="font-bold group-hover:accent-text transition-colors">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-4 font-mono">{student.gpa}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 min-w-[100px] h-1.5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-none rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${student.attendance}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full accent-bg" 
                          />
                        </div>
                        <span className="text-xs font-medium">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-slate-900 dark:text-slate-400 font-medium">{student.lastActive}</td>
                    <td className="py-4">
                        <button 
                          onClick={() => toast.info(`Opening profile for ${student.name}`)}
                          className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors"
                        >
                        <ChevronRight className="w-5 h-5 text-slate-900" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-900 font-bold">
                      No students found matching "{searchQuery}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
