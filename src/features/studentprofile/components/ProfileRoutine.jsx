import React, { useState, useEffect } from "react";
import { Clock, Calendar, Edit2, Check, X, Plus } from "lucide-react";
import {
  DAYS_SHORT,
  parseScheduleByDay,
  serializeScheduleByDay,
} from "../../../utils/studentRoutines";
import { cn } from "../../../lib/utils";

const DAY_LABELS = {
  Sat: "Saturday",
  Sun: "Sunday",
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
};

export const ProfileRoutine = ({ routines, student, studentClass, onUpdateSchedule }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [scheduleByDay, setScheduleByDay] = useState(() =>
    parseScheduleByDay(student?.class_days, student?.class_time)
  );

  useEffect(() => {
    setScheduleByDay(parseScheduleByDay(student?.class_days, student?.class_time));
  }, [student]);

  const batchRoutines = routines
    .filter((r) => r.className === studentClass)
    .sort((a, b) => {
      const days = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
      const dayDiff = days.indexOf(a.day) - days.indexOf(b.day);
      if (dayDiff !== 0) return dayDiff;
      return a.startTime.localeCompare(b.startTime);
    });

  const handleAddLecture = (day) => {
    setScheduleByDay((prev) => {
      const current = prev[day] || [];
      const last = current[current.length - 1];
      let nextTime = "10:00";
      if (last) {
        const [h, m] = last.split(":").map(Number);
        const nextHour = Number.isNaN(h) ? 16 : (h + 2) % 24;
        nextTime = `${String(nextHour).padStart(2, "0")}:${String(Number.isNaN(m) ? 0 : m).padStart(2, "0")}`;
        if (current.includes(nextTime)) nextTime = "18:00";
      }
      return { ...prev, [day]: [...current, nextTime] };
    });
  };

  const handleTimeChange = (day, index, value) => {
    setScheduleByDay((prev) => ({
      ...prev,
      [day]: (prev[day] || []).map((t, i) => (i === index ? value : t)),
    }));
  };

  const handleRemoveLecture = (day, index) => {
    setScheduleByDay((prev) => ({
      ...prev,
      [day]: (prev[day] || []).filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    if (!onUpdateSchedule) return;
    setSaving(true);
    const { class_days, class_time } = serializeScheduleByDay(scheduleByDay);
    const ok = await onUpdateSchedule(class_days, class_time);
    setSaving(false);
    if (ok) {
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900">Class schedule</h3>
            <p className="text-xs text-slate-400">
              Per-day lectures · syncs automatically to Dashboard &amp; Attendance
            </p>
          </div>
        </div>

        {onUpdateSchedule && !isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-3 py-2 sm:py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors cursor-pointer shrink-0"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Manage Schedule</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DAYS_SHORT.map((day) => {
              const times = scheduleByDay[day] || [];
              return (
                <div
                  key={day}
                  className={cn(
                    "p-3 rounded-xl border transition-colors space-y-2.5",
                    times.length > 0
                      ? "bg-indigo-50/30 border-indigo-200/70"
                      : "bg-slate-50/70 border-slate-200/70"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800">
                        {DAY_LABELS[day]}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-semibold px-2 py-0.5 rounded-full",
                          times.length > 0
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-slate-200/70 text-slate-500"
                        )}
                      >
                        {times.length}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddLecture(day)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add</span>
                    </button>
                  </div>

                  {times.length === 0 ? (
                    <p className="text-[11px] text-slate-400">Off day (0 lectures)</p>
                  ) : (
                    <div className="space-y-1.5">
                      {times.map((time, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <input
                            type="time"
                            value={time}
                            onChange={(e) => handleTimeChange(day, idx, e.target.value)}
                            className="flex-1 px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-500 text-slate-800"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveLecture(day, idx)}
                            aria-label="Remove lecture"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setScheduleByDay(parseScheduleByDay(student?.class_days, student?.class_time));
                setIsEditing(false);
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{saving ? "Saving..." : "Save Schedule"}</span>
            </button>
          </div>
        </div>
      ) : batchRoutines.length === 0 ? (
        <p className="text-xs text-slate-400 py-2">
          No class schedule set yet. Click &quot;Manage Schedule&quot; to add days and lectures.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {batchRoutines.map((routine) => (
            <div
              key={routine.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100"
            >
              <div className="flex flex-col items-center justify-center w-11 h-11 bg-white rounded-xl border border-slate-100 shrink-0">
                <span className="text-[11px] font-bold text-indigo-600 uppercase">
                  {routine.day.slice(0, 3)}
                </span>
                <span className="text-[9px] text-slate-400">Day</span>
              </div>

              <div className="flex-1 min-w-0">
                {routine.subject && (
                  <span className="inline-block px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-[11px] font-semibold mb-1">
                    {routine.subject}
                  </span>
                )}
                <div className="flex items-center gap-1.5 text-slate-500">
                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="text-xs font-medium truncate">
                    {routine.startTime} - {routine.endTime}
                  </span>
                </div>
              </div>

              <div className="w-1 h-7 rounded-full bg-indigo-500 shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
