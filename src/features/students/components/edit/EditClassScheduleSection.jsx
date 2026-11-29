import React from "react";

const inputCls =
  "w-full px-3.5 py-2.5 text-sm bg-slate-50/80 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

export const EditClassScheduleSection = ({ editingStudent, onChange }) => {
  return (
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
  );
};
