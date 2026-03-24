import React from 'react';
import { BookOpen, GraduationCap, Award, FileText, Clock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

const AcademicsView: React.FC = () => {
  const [viewMode, setViewMode] = React.useState<'overview' | 'details'>('overview');

  const courses = [
    { id: 'CS101', name: 'Introduction to Computer Science', instructor: 'Dr. Sarah Smith', credits: 4, grade: 'A', progress: 85, attendance: 95 },
    { id: 'MA201', name: 'Advanced Mathematics', instructor: 'Prof. James Wilson', credits: 3, grade: 'B+', progress: 72, attendance: 88 },
    { id: 'PH102', name: 'Applied Physics', instructor: 'Dr. Robert Brown', credits: 4, grade: 'A-', progress: 90, attendance: 92 },
    { id: 'ENG201', name: 'Technical Communication', instructor: 'Ms. Emily Davis', credits: 2, grade: 'A', progress: 95, attendance: 98 },
  ];

  const upcomingExams = [
    { subject: 'Data Structures', date: 'Oct 15, 2026', time: '10:00 AM', venue: 'Hall A' },
    { subject: 'Operating Systems', date: 'Oct 18, 2026', time: '02:00 PM', venue: 'Hall B' },
  ];

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Academic Records</h1>
          <p className="text-slate-900 dark:text-slate-400 mt-1 font-medium">Track your courses, grades, and academic progress.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setViewMode(viewMode === 'overview' ? 'details' : 'overview')}
            className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold hover:border-indigo-500 transition-all"
          >
            {viewMode === 'overview' ? 'View Details' : 'Back to Overview'}
          </button>
          <div className="px-4 py-2 rounded-2xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span className="text-sm font-bold">CGPA: 3.85</span>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm font-bold">Attendance: 92%</span>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {viewMode === 'overview' ? (
          <motion.div 
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-display font-bold flex items-center gap-2">
                <BookOpen className="w-5 h-5 accent-text" />
                Current Courses
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {courses.map((course, idx) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{course.id}</span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">{course.name}</h3>
                        <p className="text-sm text-slate-900 font-bold">{course.instructor}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-display font-bold text-slate-900 dark:text-white">{course.grade}</span>
                        <p className="text-xs text-slate-900 font-bold uppercase tracking-tighter">Current Grade</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-900">
                        <span>Course Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-none rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full accent-bg rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-xl font-display font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-rose-500" />
                Upcoming Exams
              </h2>
              <div className="space-y-4">
                {upcomingExams.map((exam, idx) => (
                  <motion.div
                    key={exam.subject}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="p-5 rounded-3xl bg-rose-500/5 border border-rose-500/10 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-500/20">
                        <FileText className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{exam.subject}</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-slate-900 font-bold">Date: <span className="text-slate-900 dark:text-white font-medium">{exam.date}</span></div>
                      <div className="text-slate-900 font-bold">Time: <span className="text-slate-900 dark:text-white font-medium">{exam.time}</span></div>
                      <div className="text-slate-900 font-bold col-span-2">Venue: <span className="text-slate-900 dark:text-white font-medium">{exam.venue}</span></div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-6 rounded-3xl bg-indigo-500 text-white space-y-4 shadow-xl shadow-indigo-500/20">
                <GraduationCap className="w-10 h-10 opacity-50" />
                <h3 className="text-xl font-bold leading-tight">Ready for Graduation?</h3>
                <p className="text-indigo-100 text-sm">You have completed 35% of your degree requirements. Keep it up!</p>
                <button 
                  onClick={() => toast.info("Detailed degree audit report coming soon...")}
                  className="w-full py-3 rounded-2xl bg-white text-indigo-500 font-bold text-sm hover:bg-slate-50 transition-colors"
                >
                  View Degree Audit
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bento-card">
                <h3 className="text-xl font-bold mb-6">GPA Breakdown</h3>
                <div className="space-y-4">
                  {courses.map(c => (
                    <div key={c.id} className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                      <div>
                        <p className="font-bold">{c.name}</p>
                        <p className="text-xs text-slate-900 font-bold">{c.credits} Credits</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold accent-text">{c.grade}</p>
                        <p className="text-xs text-slate-900 font-bold">Grade Point: {c.grade === 'A' ? '4.0' : c.grade === 'A-' ? '3.7' : '3.3'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bento-card">
                <h3 className="text-xl font-bold mb-6">Attendance Details</h3>
                <div className="space-y-6">
                  {courses.map(c => (
                    <div key={c.id} className="space-y-2">
                      <div className="flex justify-between text-sm font-bold">
                        <span>{c.name}</span>
                        <span className={c.attendance > 90 ? 'text-emerald-500' : 'text-indigo-500'}>{c.attendance}%</span>
                      </div>
                      <div className="h-2 w-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-none rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${c.attendance > 90 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                          style={{ width: `${c.attendance}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-900 font-bold">Classes Attended: {Math.round(c.attendance * 0.3)}/30</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AcademicsView;
