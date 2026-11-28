import React from "react";
import { Clock, Play, Calendar } from "lucide-react";
import { format } from "date-fns";
import { useRoutine } from "../hooks/useRoutine";
import { useStudents } from "../../students/hooks/useStudents";
import { fetchDailyAttendance } from "../../attendance/services/attendanceService";
import { cn } from "../../../lib/utils";
export const UpcomingClasses = () => {
    const { routines, loading: routineLoading } = useRoutine();
    const { students, loading: studentsLoading } = useStudents();
    const [activeTab, setActiveTab] = React.useState('today');
    const [takenSessions, setTakenSessions] = React.useState(new Set());
    const [loadingTaken, setLoadingTaken] = React.useState(false);
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const getTodayDay = () => {
        return days[new Date().getDay()];
    };
    const todayDate = format(new Date(), 'yyyy-MM-dd');
    React.useEffect(() => {
        const checkTaken = async () => {
            setLoadingTaken(true);
            try {
                const records = await fetchDailyAttendance(todayDate);
                const taken = new Set();
                Object.keys(records).forEach(key => {
                    const [studentId, time] = key.split('_');
                    const student = students.find(s => s.id === studentId);
                    if (student && (student.class || student.batch)) {
                        const className = student.class || student.batch;
                        taken.add(`${className}_${time}`);
                    }
                });
                setTakenSessions(taken);
            }
            catch (error) {
                console.error("Error fetching taken status:", error);
            }
            finally {
                setLoadingTaken(false);
            }
        };
        if (students.length > 0) {
            checkTaken();
        }
    }, [students, todayDate]);
    const getTomorrowDay = () => {
        const tomorrowIndex = (new Date().getDay() + 1) % 7;
        return days[tomorrowIndex];
    };
    const today = getTodayDay();
    const tomorrow = getTomorrowDay();
    const todayClasses = routines
        .filter(r => {
        const isDayMatch = r.day.toLowerCase() === today.toLowerCase();
        if (!isDayMatch)
            return false;
        if (!r.student_id)
            return false;
        const student = students.find(s => s.id === r.student_id);
        return student && student.status !== 'finished';
    })
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
    const tomorrowClasses = routines
        .filter(r => {
        const isDayMatch = r.day.toLowerCase() === tomorrow.toLowerCase();
        if (!isDayMatch)
            return false;
        if (!r.student_id)
            return false;
        const student = students.find(s => s.id === r.student_id);
        return student && student.status !== 'finished';
    })
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
    const currentClasses = activeTab === 'today' ? todayClasses : tomorrowClasses;
    const currentDay = activeTab === 'today' ? today : tomorrow;
    const loading = routineLoading || studentsLoading;
    const getStudentsByClass = (className) => {
        return students.filter(s => s.class === className);
    };
    if (loading)
        return <div className="h-48 flex items-center justify-center bg-white rounded-2xl animate-pulse p-8">
    <Clock className="w-6 h-6 text-slate-300 animate-spin"/>
  </div>;
    return (<div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
            <Play className="w-3.5 h-3.5 fill-current"/>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Classes routine</h3>
            <div className="inline-flex bg-slate-100 p-0.5 rounded-lg mt-1.5 gap-0.5">
              <button onClick={() => setActiveTab('today')} className={cn("px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer", activeTab === 'today'
            ? "bg-white text-indigo-600 shadow-xs"
            : "text-slate-500 hover:text-slate-700")}>
                Today ({today})
              </button>
              <button onClick={() => setActiveTab('tomorrow')} className={cn("px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer", activeTab === 'tomorrow'
            ? "bg-white text-indigo-600 shadow-xs"
            : "text-slate-500 hover:text-slate-700")}>
                Tomorrow ({tomorrow})
              </button>
            </div>
          </div>
        </div>
        <div className="px-3 py-1.5 bg-indigo-50 rounded-xl flex flex-col items-center justify-center min-w-[68px] shrink-0">
          <span className="text-sm font-bold text-indigo-600 leading-none">{currentClasses.length}</span>
          <span className="text-[10px] font-medium text-indigo-500/80 mt-0.5">Scheduled</span>
        </div>
      </div>

      <div className="p-4 space-y-2.5 overflow-y-auto flex-1">
        {currentClasses.length === 0 ? (<div className="py-4 flex flex-col items-center justify-center text-center h-full">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2.5">
              <Calendar className="w-4 h-4 text-slate-400"/>
            </div>
            <p className="text-xs font-medium text-slate-500">No classes scheduled {activeTab}</p>
          </div>) : (currentClasses.map((routine) => (<div key={routine.id} className="relative p-4 bg-slate-50 rounded-2xl border border-transparent">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center justify-center px-3 py-2 bg-white rounded-xl shadow-sm border border-slate-100 min-w-[70px]">
                  <span className="text-xs font-black text-slate-900">{routine.startTime}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-slate-900 truncate uppercase">{routine.className}</span>
                    {routine.subject && (<span className="px-1.5 py-0.5 bg-blue-500/10 text-blue-500 text-[8px] font-black uppercase rounded border border-blue-500/20 tracking-tighter">
                        {routine.subject}
                      </span>)}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3 text-slate-400"/>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Till {routine.endTime}
                    </span>
                  </div>

                  {activeTab === 'today' && takenSessions.has(`${routine.className}_${routine.startTime}`) && (<div className="mt-1">
                      <span className="text-[9px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase tracking-widest">
                        Already Taken
                      </span>
                    </div>)}

                  <div className="flex flex-wrap gap-1 mt-2">
                    {getStudentsByClass(routine.className).map(s => (<span key={s.id} className="text-[8px] px-1 bg-white text-slate-400 rounded border border-slate-100 font-bold uppercase">
                        {s.name}
                      </span>))}
                  </div>
                </div>

                <div className="w-1.5 h-8 rounded-full bg-indigo-500/20"/>
              </div>
            </div>)))}
      </div>
    </div>);
};
