import React from "react";
import { Check, X } from "lucide-react";
import { cn } from "../../../lib/utils";
export const AttendanceItem = ({ activity }) => {
    const isPresent = activity.status === "present";
    const isCaughtUp = activity.status === "caught_up";
    const statusLabel = isPresent ? "Present" : isCaughtUp ? "Caught Up" : "Absent";
    return (<div className="flex items-center gap-3 py-2.5">
      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0", isPresent
            ? "bg-emerald-50 text-emerald-600"
            : isCaughtUp
                ? "bg-amber-50 text-amber-600"
                : "bg-red-50 text-red-500")}>
        {isPresent || isCaughtUp ? <Check className="w-4 h-4 stroke-[2.5]"/> : <X className="w-4 h-4 stroke-[2.5]"/>}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-900 truncate">{activity.studentName}</p>
        <p className="text-xs text-slate-400 mt-0.5">
          {new Date(activity.date).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
        })}
        </p>
      </div>
      <div className="text-right shrink-0">
        <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", isPresent
            ? "bg-emerald-50 text-emerald-600"
            : isCaughtUp
                ? "bg-amber-50 text-amber-600"
                : "bg-red-50 text-red-500")}>
          {statusLabel}
        </span>
      </div>
    </div>);
};
