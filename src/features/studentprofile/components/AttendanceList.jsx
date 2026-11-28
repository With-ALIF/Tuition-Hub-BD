import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "../../../lib/utils";
export const AttendanceList = ({ attendance, }) => (<div className="space-y-2.5">
    <p className="text-xs font-semibold text-slate-700">Recent logs</p>

    {attendance.slice(0, 5).map((record, idx) => (<div key={idx} className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-slate-100 shadow-xs">
        <div className="flex items-center gap-3">
          <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0", record.status === "caught_up"
            ? "bg-amber-50 text-amber-600"
            : record.status === "present"
                ? "bg-indigo-50 text-indigo-600"
                : "bg-red-50 text-red-600")}>
            {record.status === "caught_up" || record.status === "present" ? (<CheckCircle2 className="w-4 h-4"/>) : (<XCircle className="w-4 h-4"/>)}
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-800">
              {new Date(record.date).toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
        })}
            </p>
            <p className="text-[11px] text-slate-400">
              {record.status === "caught_up"
            ? "Caught Up"
            : record.status === "present"
                ? "Attended"
                : "Missed"}
            </p>
          </div>
        </div>
        <span className={cn("px-3 py-1 rounded-full text-[11px] font-semibold capitalize", record.status === "caught_up"
            ? "bg-amber-50 text-amber-600"
            : record.status === "present"
                ? "bg-indigo-50 text-indigo-600"
                : "bg-red-50 text-red-600")}>
          {record.status === "caught_up" ? "Caught Up" : record.status}
        </span>
      </div>))}

    {attendance.length === 0 && (<div className="text-center py-8 bg-white rounded-xl border border-dashed border-slate-200">
        <p className="text-xs text-slate-400 font-medium">No attendance records found.</p>
      </div>)}
  </div>);
