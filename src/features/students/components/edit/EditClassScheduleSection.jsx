import React from "react";
import { cn } from "../../../../lib/utils";

const inputCls =
  "w-full px-3.5 py-2.5 text-sm bg-slate-50/80 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

export const EditClassScheduleSection = ({ editingStudent, onChange }) => {
  const daysOfWeek = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

  const toggleDay = (day) => {
    const currentDays = editingStudent.class_days || [];
    const newDays = currentDays.includes(day)
      ? currentDays.filter((d) => d !== day)
      : [...currentDays, day];
    onChange({ class_days: newDays });
  };

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label className={labelCls}>Monthly Fee (৳)</label>
          <input
            required
            type="number"
            className={`${inputCls} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            placeholder="0"
            value={editingStudent.monthly_fee === 0 ? "" : editingStudent.monthly_fee}
            onChange={(e) =>
              onChange({ monthly_fee: e.target.value === "" ? 0 : Number(e.target.value) })
            }
          />
        </div>
        <div>
          <label className={labelCls}>Lectures / Month</label>
          <input
            required
            type="number"
            className={`${inputCls} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            placeholder="12"
            value={
              editingStudent.lectures_per_month === 0 ? "" : editingStudent.lectures_per_month
            }
            onChange={(e) =>
              onChange({
                lectures_per_month: e.target.value === "" ? 0 : Number(e.target.value),
              })
            }
          />
        </div>
        <div>
          <label className={labelCls}>Lectures / Week</label>
          <input
            required
            type="number"
            className={`${inputCls} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            placeholder="3"
            value={
              editingStudent.lectures_per_week === 0 ? "" : editingStudent.lectures_per_week
            }
            onChange={(e) =>
              onChange({
                lectures_per_week: e.target.value === "" ? 0 : Number(e.target.value),
              })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
        <div className="sm:col-span-8">
          <label className={labelCls}>Class Days</label>
          <div className="grid grid-cols-7 gap-1.5">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={cn(
                  "py-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer",
                  editingStudent.class_days?.includes(day)
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-4">
          <label className={labelCls}>Class Time</label>
          <input
            type="time"
            className={inputCls}
            value={editingStudent.class_time || "10:00"}
            onChange={(e) => onChange({ class_time: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};
