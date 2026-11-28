import React from "react";
import { StatusButtons } from "./StatusButtons";
export const StudentRow = ({ student, currentStatus, caughtUpDate, onStatusChange }) => {
    return (<div className="bg-white rounded-[2rem] p-4 sm:p-6 border border-slate-200/60 shadow-sm transition-all group relative">
      <div className="flex flex-col gap-6">
        <div className="flex items-start sm:items-center justify-between gap-2 sm:gap-4 min-w-0">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
            {student.photo ? (<img src={student.photo} alt={student.name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-[1.25rem] object-cover shadow-sm ring-2 ring-slate-50 shrink-0" referrerPolicy="no-referrer"/>) : (<div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[1.25rem] bg-indigo-50 flex items-center justify-center text-lg font-black text-indigo-600 transition-all shrink-0">
                {student.name.charAt(0)}
              </div>)}
            <div className="min-w-0 flex-1">
              <h4 className="font-black text-slate-900 text-base sm:text-lg tracking-tight leading-tight break-words" title={student.name}>{student.name}</h4>
              <div className="flex items-center mt-2">
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-100 whitespace-nowrap">
                  {student.class}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2">
          {currentStatus === 'caught_up' && caughtUpDate ? (<div className="w-full py-2.5 px-4 bg-orange-50 text-orange-600 text-xs sm:text-sm font-bold text-center rounded-xl border border-orange-200">
              Mark taken {new Date(caughtUpDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
              <button onClick={() => onStatusChange(student.id, 'cleared')} className="ml-3 text-[10px] px-2 py-0.5 bg-orange-100 rounded-md hover:bg-orange-200">
                Undo
              </button>
            </div>) : (<StatusButtons studentId={student.id} currentStatus={currentStatus} onStatusChange={onStatusChange}/>)}
        </div>
      </div>
    </div>);
};
