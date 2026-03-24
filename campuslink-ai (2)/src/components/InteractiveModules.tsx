import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Users, 
  CheckCircle2, 
  Loader2, 
  FileText, 
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import { toast } from 'sonner';

// --- Smart Internal Mark Calculator ---
export const InternalMarkCalculator: React.FC<{ isChat?: boolean }> = ({ isChat }) => {
  const [marks, setMarks] = useState({ ia1: '', ia2: '', ia3: '' });
  const [average, setAverage] = useState(0);
  const [target, setTarget] = useState(0);

  useEffect(() => {
    const m1 = parseFloat(marks.ia1) || 0;
    const m2 = parseFloat(marks.ia2) || 0;
    const m3 = parseFloat(marks.ia3) || 0;
    const avg = (m1 + m2 + m3) / 3;
    setAverage(avg);

    const needed = (90 - (avg * 0.2)) / 0.8;
    setTarget(Math.max(0, Math.min(100, needed)));
  }, [marks]);

  const getProgressColor = () => {
    if (average < 50) return 'bg-rose-500';
    if (average < 75) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className={`${isChat ? 'p-0 bg-transparent border-none shadow-none' : 'bento-card'} h-full flex flex-col`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
          <Calculator className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-bold font-display">Internal Calculator</h3>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {['ia1', 'ia2', 'ia3'].map((ia) => (
          <div key={ia} className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-900">{ia.toUpperCase()}</label>
            <input 
              type="number" 
              max="100"
              value={marks[ia as keyof typeof marks]}
              onChange={(e) => setMarks({ ...marks, [ia]: e.target.value })}
              placeholder="0"
              className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500 transition-all font-mono font-bold text-sm"
            />
          </div>
        ))}
      </div>

      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-bold">
            <span>Average Score</span>
            <span className="accent-text">{average.toFixed(1)}%</span>
          </div>
          <div className="h-2.5 w-full bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${average}%` }}
              className={`h-full ${getProgressColor()} transition-all duration-500`}
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-900 font-bold">Target for 'O' Grade</p>
            <h4 className="text-lg font-bold">University Exam</h4>
          </div>
          <div className="text-right">
            <span className="text-2xl font-display font-bold text-indigo-500">{target.toFixed(0)}</span>
            <span className="text-xs text-slate-900 font-bold ml-1">/ 100</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Staff Attendance & Leave Manager ---
export const StaffAttendanceManager: React.FC = () => {
  const [dept, setDept] = useState('CSE');
  const [year, setYear] = useState('3rd Year');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Dummy data for Donut Chart
  const present = 85;
  const absent = 15;
  const total = present + absent;
  const strokeDasharray = `${(present / total) * 100} ${100 - (present / total) * 100}`;

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsSuccess(true);
      toast.success("Attendance report generated successfully!");
      setTimeout(() => setIsSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="bento-card h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold font-display">Attendance Manager</h3>
        </div>
        <div className="flex gap-2">
          <select 
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-none rounded-lg px-2 py-1 text-[10px] font-bold outline-none"
          >
            <option>CSE</option>
            <option>EEE</option>
            <option>MECH</option>
            <option>ECE</option>
          </select>
          <select 
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-none rounded-lg px-2 py-1 text-[10px] font-bold outline-none"
          >
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row items-center gap-8">
        {/* Simple CSS Donut Chart */}
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#f43f5e" strokeWidth="4" />
            <circle 
              cx="18" cy="18" r="15.9" 
              fill="transparent" 
              stroke="#10b981" 
              strokeWidth="4" 
              strokeDasharray={strokeDasharray}
              strokeDashoffset="0"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold">{present}%</span>
            <span className="text-[8px] uppercase tracking-tighter text-slate-900 font-bold">Present</span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
            <span className="text-xs font-bold text-slate-900">Present Today</span>
            <span className="text-sm font-bold text-emerald-500">42 Students</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-rose-500/5 border border-rose-500/10">
            <span className="text-xs font-bold text-slate-900">Absent Today</span>
            <span className="text-sm font-bold text-rose-500">8 Students</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold text-slate-900">On Leave</span>
            <span className="text-sm font-bold">2 Staff</span>
          </div>
        </div>
      </div>

      <button 
        onClick={handleGenerateReport}
        disabled={isGenerating}
        className="w-full mt-6 py-3 rounded-2xl accent-bg text-white font-bold text-sm shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 overflow-hidden relative"
      >
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div
              key="loading"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </motion.div>
          ) : isSuccess ? (
            <motion.div
              key="success"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Report Ready
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Generate Report
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
};
