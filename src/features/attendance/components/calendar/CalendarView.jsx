import React, { useState } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  parseISO,
} from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../../../lib/utils";

export const CalendarView = ({ records, students = [], fallbackStudent }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const getRecordsForDay = (day) => {
    return records.filter((r) => isSameDay(parseISO(r.date), day));
  };

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const selectedRecords = selectedDay ? getRecordsForDay(selectedDay) : [];

  return (
    <div className="p-3 sm:p-4 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 max-w-md mx-auto lg:max-w-none w-full">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {format(currentMonth, "MMMM yyyy")}
            </h2>
            <div className="flex items-center gap-1 bg-indigo-50/80 p-1 rounded-xl border border-indigo-100">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Previous month"
                className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center text-[11px] font-semibold text-slate-400 py-0.5"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, idx) => {
              const dayRecords = getRecordsForDay(day);
              const isCurrentMonth = isSameMonth(day, monthStart);
              let overallStatus;

              if (dayRecords.length > 0) {
                const hasPresent = dayRecords.some((r) => r.status === "present");
                const hasCaughtUp = dayRecords.some((r) => r.status === "caught_up");
                const hasAbsent = dayRecords.some((r) => r.status === "absent");
                if (hasPresent) overallStatus = "present";
                else if (hasCaughtUp) overallStatus = "caught_up";
                else if (hasAbsent) overallStatus = "absent";
              }

              const isSelected = selectedDay && isSameDay(day, selectedDay);

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => isCurrentMonth && setSelectedDay(day)}
                  className={cn(
                    "h-8 sm:h-9 flex flex-col items-center justify-center rounded-lg text-xs font-semibold transition-all border relative overflow-hidden",
                    !isCurrentMonth
                      ? "opacity-20 border-transparent cursor-default"
                      : "border-slate-100 hover:border-indigo-200 cursor-pointer",
                    overallStatus === "present" &&
                      "bg-emerald-50 text-emerald-700 border-emerald-200/70",
                    overallStatus === "caught_up" &&
                      "bg-amber-50 text-amber-700 border-amber-200/70",
                    overallStatus === "absent" &&
                      "bg-red-50 text-red-700 border-red-200/70",
                    !overallStatus && isCurrentMonth && "bg-white text-slate-600",
                    isSelected && "ring-2 ring-indigo-500 ring-offset-1 border-transparent"
                  )}
                >
                  <span className={cn("relative z-10", isSelected && "text-indigo-600 font-bold")}>
                    {format(day, "d")}
                  </span>

                  {dayRecords.length > 0 && (
                    <div className="flex items-center justify-center gap-0.5 mt-0.5">
                      {dayRecords.slice(0, 4).map((rec, index) => (
                        <span
                          key={rec.id || index}
                          className={cn(
                            "w-1 h-1 rounded-full",
                            rec.status === "present"
                              ? "bg-emerald-500"
                              : rec.status === "caught_up"
                                ? "bg-amber-500"
                                : "bg-red-500"
                          )}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-center gap-5 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-slate-600">Present</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-slate-600">Absent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="text-slate-600">Caught up</span>
            </div>
          </div>
        </div>

        <div className={cn("lg:col-span-5", !selectedDay && "hidden lg:block")}>
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 h-full min-h-[240px] flex flex-col">
            {selectedDay ? (
              <>
                <div className="flex items-center justify-between mb-3 shrink-0">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Day Details</h3>
                    <p className="text-xs text-slate-500">
                      {format(selectedDay, "EEEE, MMMM d")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDay(null)}
                    className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <div className="space-y-2 flex-1 overflow-y-auto max-h-56">
                  {selectedRecords.map((record) => {
                    const sId = record.student_id || record.studentId || record.studentID;
                    const student =
                      students?.find((s) => s.id === sId) || fallbackStudent;
                    const displayName = student?.name || "Student";
                    const displayClass = student?.class || "General";

                    return (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {student?.photo ? (
                            <img
                              src={student.photo}
                              alt={displayName}
                              className="w-8 h-8 rounded-lg object-cover shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div
                              className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0",
                                record.status === "present"
                                  ? "bg-emerald-50 text-emerald-600"
                                  : record.status === "caught_up"
                                    ? "bg-amber-50 text-amber-600"
                                    : "bg-red-50 text-red-600"
                              )}
                            >
                              {displayName.charAt(0)}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">
                              {displayName}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {displayClass}
                            </p>
                          </div>
                        </div>
                        <span
                          className={cn(
                            "text-[11px] font-semibold px-2 py-0.5 rounded-full ml-2 shrink-0",
                            record.status === "present"
                              ? "bg-emerald-100/80 text-emerald-700"
                              : record.status === "caught_up"
                                ? "bg-amber-100/80 text-amber-700"
                                : "bg-red-100/80 text-red-700"
                          )}
                        >
                          {record.status === "caught_up"
                            ? "Caught up"
                            : record.status === "present"
                              ? "Present"
                              : "Absent"}
                        </span>
                      </div>
                    );
                  })}

                  {selectedRecords.length === 0 && (
                    <div className="py-10 text-center">
                      <p className="text-xs font-medium text-slate-400">
                        No records for this day
                      </p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-400 mb-2.5">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-700">Day Details</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Select a date on the calendar to view attendance details.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
