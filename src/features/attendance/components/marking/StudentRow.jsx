import React from "react";
import { StatusButtons } from "./StatusButtons";

const AVATAR_TONES = [
  "bg-indigo-100 text-indigo-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-800",
  "bg-sky-100 text-sky-700",
];

function getAvatarTone(name) {
  const code = (name || "A").charCodeAt(0);
  return AVATAR_TONES[code % AVATAR_TONES.length];
}

export const StudentRow = ({
  student,
  currentStatus,
  caughtUpDate,
  onStatusChange,
}) => {
  return (
    <div className="py-4 first:pt-1 last:pb-1 space-y-3.5">
      <div className="flex items-center gap-3.5 min-w-0">
        {student.photo ? (
          <img
            src={student.photo}
            alt={student.name}
            className="w-11 h-11 rounded-xl object-cover ring-2 ring-slate-100 shrink-0"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold shrink-0 ${getAvatarTone(
              student.name
            )}`}
          >
            {student.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug break-words">
            {student.name}
          </h4>
          <span className="inline-block mt-1 px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
            {student.class}
          </span>
        </div>
      </div>

      {currentStatus === "caught_up" && caughtUpDate ? (
        <div className="w-full py-2.5 px-4 bg-amber-50 text-amber-800 text-xs sm:text-sm font-semibold text-center rounded-xl border border-amber-200 flex items-center justify-center gap-3">
          <span>
            Mark taken{" "}
            {new Date(caughtUpDate).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
            })}
          </span>
          <button
            type="button"
            onClick={() => onStatusChange(student.id, "cleared")}
            className="text-xs px-2.5 py-1 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer"
          >
            Undo
          </button>
        </div>
      ) : (
        <StatusButtons
          studentId={student.id}
          currentStatus={currentStatus}
          onStatusChange={onStatusChange}
        />
      )}
    </div>
  );
};
