import React from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { cn } from "../../../../lib/utils";

export const StatusButtons = ({ studentId, currentStatus, onStatusChange }) => {
  const isPresent = currentStatus === "present";
  const isAbsent = currentStatus === "absent";

  return (
    <div className="flex items-center gap-2.5 w-full">
      <button
        type="button"
        onClick={() =>
          onStatusChange(studentId, isPresent ? "cleared" : "present")
        }
        className={cn(
          "flex-1 h-12 flex items-center justify-center gap-2 px-4 rounded-xl text-sm font-semibold transition-all border active:scale-95 cursor-pointer",
          isPresent
            ? "bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/20"
            : "bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
        )}
      >
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>Present</span>
      </button>

      <button
        type="button"
        onClick={() =>
          onStatusChange(studentId, isAbsent ? "cleared" : "absent")
        }
        className={cn(
          "flex-1 h-12 flex items-center justify-center gap-2 px-4 rounded-xl text-sm font-semibold transition-all border active:scale-95 cursor-pointer",
          isAbsent
            ? "bg-red-600 text-white border-red-600 shadow-sm shadow-red-600/20"
            : "bg-white text-slate-600 border-slate-200 hover:border-red-300 hover:bg-red-50/50 hover:text-red-700"
        )}
      >
        <XCircle className="w-4 h-4 shrink-0" />
        <span>Absent</span>
      </button>

      {currentStatus && currentStatus !== "cleared" && (
        <button
          type="button"
          onClick={() => onStatusChange(studentId, "cleared")}
          className="h-12 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1.5 border border-slate-200/70 shrink-0 cursor-pointer"
          title="Clear selection"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-xs font-medium hidden sm:inline">Clear</span>
        </button>
      )}
    </div>
  );
};
