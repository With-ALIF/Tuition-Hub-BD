import React from "react";
export const RoutineCardStudents = ({ className, students, studentId }) => {
    const batchStudents = students.filter(s => {
        if (studentId) {
            return s.id === studentId && s.status !== 'finished';
        }
        return (s.class === className || s.name === className) && s.status !== 'finished';
    });
    return (<div className="pt-3 border-t border-slate-50">
      <div className="flex flex-wrap gap-1.5 font-bold">
        {batchStudents.length > 0 ? (batchStudents.slice(0, 3).map(s => (<div key={s.id} className="px-2 py-1 bg-indigo-50/50 text-indigo-600 rounded-lg text-[8px] font-black uppercase tracking-tight">
              {s.name.split(' ')[0]}
            </div>))) : (<span className="text-[9px] text-slate-400 font-bold italic uppercase tracking-widest px-1">No Student</span>)}
        {batchStudents.length > 3 && (<div className="px-2 py-1 bg-slate-100 text-slate-500 rounded-lg text-[8px] font-black">
            +{batchStudents.length - 3}
          </div>)}
      </div>
    </div>);
};
