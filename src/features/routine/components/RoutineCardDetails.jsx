import React from "react";
import { BookOpen } from "lucide-react";
export const RoutineCardDetails = ({ routine }) => (<div className="flex flex-col gap-3">
    {routine.subject && (<div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100">
        <BookOpen className="w-3 h-3 text-indigo-500"/>
        <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest truncate">
          {routine.subject}
        </span>
      </div>)}
  </div>);
