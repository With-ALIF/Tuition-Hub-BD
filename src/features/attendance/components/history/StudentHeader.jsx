import React from "react";
export const StudentHeader = ({ student }) => {
    return (<div className="p-8 border-b border-slate-100 bg-slate-50/30">
      <div className="flex items-center gap-6">
        {student.photo ? (<img src={student.photo} alt={student.name} className="w-20 h-20 rounded-3xl object-cover shadow-xl" referrerPolicy="no-referrer"/>) : (<div className="w-20 h-20 rounded-3xl bg-emerald-500 flex items-center justify-center text-2xl font-black text-white shadow-xl shadow-emerald-500/20">
            {student.name.charAt(0)}
          </div>)}
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{student.name}</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest shadow-sm">
              {student.class}
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{student.phone}</span>
          </div>
        </div>
      </div>
    </div>);
};
