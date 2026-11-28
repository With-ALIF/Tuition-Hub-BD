import React, { useState } from "react";
import { motion } from "motion/react";
import { CalendarClock, Check, RotateCcw } from "lucide-react";
import { DatePicker } from "./DatePicker";
import { AttendanceTable } from "./AttendanceTable";
import { SaveButton } from "./SaveButton";
import { useAttendanceMarking } from "../../hooks/useAttendanceMarking";
import { MarkTakenModal } from "./MarkTakenModal";

export const AttendancePanel = ({ date, setDate }) => {
  const [selectedPendingClass, setSelectedPendingClass] = useState(null);
  const {
    students,
    records,
    sessions,
    loading,
    saving,
    handleStatusChange,
    handleSave,
    handleUndo,
    pendingClasses,
    handleMarkTaken,
  } = useAttendanceMarking(date);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-60">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      key="attendance"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="w-full sm:max-w-md">
          <DatePicker date={date} setDate={setDate} />
        </div>

        <button
          type="button"
          onClick={handleUndo}
          className="px-4 py-2.5 bg-slate-100/80 hover:bg-slate-200/80 text-slate-600 rounded-xl text-xs sm:text-sm font-medium transition-all w-full sm:w-auto flex items-center justify-center gap-2 border border-slate-200/70 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Undo all changes</span>
        </button>
      </div>

      {pendingClasses && pendingClasses.length > 0 && (
        <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200/70 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                Pending classes
              </h4>
              <p className="text-xs sm:text-[13px] text-slate-600">
                Classes from today and the last 72 hours awaiting attendance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {pendingClasses.map((item, idx) => (
              <div
                key={`${item.className}_${item.date}_${idx}`}
                className="bg-white rounded-xl p-4 border border-amber-200/60 shadow-xs flex flex-col justify-between gap-4 h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 text-amber-800 rounded-lg bg-amber-100/80">
                      {item.className}
                    </span>
                    <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200/60">
                      {item.startTime}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    {item.date} <span className="text-slate-500 font-medium">({item.day})</span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDate(item.date)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs sm:text-[13px] rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    <CalendarClock className="w-3.5 h-3.5" />
                    <span>Go View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPendingClass(item)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs sm:text-[13px] rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Mark Taken</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {sessions.length > 0 ? (
        <div id="attendance-table-container" className="space-y-6 pb-20 md:pb-0">
          <AttendanceTable
            students={students}
            records={records}
            sessions={sessions}
            onStatusChange={(studentId, status, shift) =>
              handleStatusChange(studentId, status, shift)
            }
          />

          <SaveButton onSave={() => handleSave("ClassTime")} saving={saving} />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
          <h4 className="text-base font-bold text-slate-700">No classes today</h4>
          <p className="text-sm text-slate-500 mt-1">
            No classes scheduled for this date.
          </p>
        </div>
      )}

      <MarkTakenModal
        isOpen={!!selectedPendingClass}
        onClose={() => setSelectedPendingClass(null)}
        pendingClass={selectedPendingClass}
        onConfirm={(takenDate, shift) =>
          handleMarkTaken(selectedPendingClass, takenDate, shift)
        }
      />
    </motion.div>
  );
};
