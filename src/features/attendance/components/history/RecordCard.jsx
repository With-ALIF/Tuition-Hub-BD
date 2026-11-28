import React from "react";
import { Check, X, ArrowLeftRight } from "lucide-react";
import { format, parseISO } from "date-fns";
import { cn } from "../../../../lib/utils";

export const RecordCard = ({ record }) => {
  const isCaughtUp = record.status === "caught_up";
  const isPresent = record.status === "present";

  let caughtUpLabel = "";
  if (isCaughtUp && record.shift && record.shift.startsWith("CaughtUp_")) {
    try {
      const parts = record.shift.split("_");
      const dateStr = parts[1];
      const timeShift = parts[2] || "Morning";
      caughtUpLabel = `Makeup for ${dateStr} (${timeShift})`;
    } catch {
      caughtUpLabel = "Taken elsewhere";
    }
  }

  return (
    <div
      className={cn(
        "flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-all",
        isCaughtUp
          ? "bg-amber-50/50 border-amber-200/70"
          : isPresent
            ? "bg-emerald-50/50 border-emerald-200/70"
            : "bg-red-50/50 border-red-200/70"
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
            isCaughtUp
              ? "bg-amber-500 text-white"
              : isPresent
                ? "bg-emerald-500 text-white"
                : "bg-red-500 text-white"
          )}
        >
          {isCaughtUp ? (
            <ArrowLeftRight className="w-4 h-4" />
          ) : isPresent ? (
            <Check className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <X className="w-4 h-4 stroke-[2.5]" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs sm:text-[13px] font-bold text-slate-900 truncate">
            {format(parseISO(record.date), "MMMM d, yyyy")}
          </p>
          <div className="flex flex-col">
            <span className="text-xs text-slate-500">
              {format(parseISO(record.date), "EEEE")}
            </span>
            {caughtUpLabel && (
              <span className="text-[11px] text-amber-700 font-medium truncate">
                {caughtUpLabel}
              </span>
            )}
          </div>
        </div>
      </div>

      <span
        className={cn(
          "px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0",
          isCaughtUp
            ? "bg-amber-100/80 text-amber-700"
            : isPresent
              ? "bg-emerald-100/80 text-emerald-700"
              : "bg-red-100/80 text-red-700"
        )}
      >
        {isCaughtUp ? "Caught Up" : isPresent ? "Present" : "Absent"}
      </span>
    </div>
  );
};
