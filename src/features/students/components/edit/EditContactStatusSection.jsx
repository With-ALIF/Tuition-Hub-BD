import React from "react";
import { cn } from "../../../../lib/utils";

const inputCls =
  "w-full px-3.5 py-2.5 text-sm bg-slate-50/80 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

export const EditContactStatusSection = ({ editingStudent, onChange }) => {
  const isFinished = editingStudent.status === "finished";

  const toggleStatus = () => {
    onChange({
      status: isFinished ? "active" : "finished",
      end_date: isFinished ? undefined : new Date().toISOString().split("T")[0],
    });
  };

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className={labelCls}>Phone Number</label>
          <input
            required
            type="tel"
            className={inputCls}
            value={editingStudent.phone || ""}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Joining Date</label>
          <input
            required
            type="date"
            className={inputCls}
            value={editingStudent.join_date ? editingStudent.join_date.split("T")[0] : ""}
            onChange={(e) => onChange({ join_date: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Telegram Chat ID (Optional)</label>
        <input
          type="text"
          className={inputCls}
          placeholder="e.g. 129384729"
          value={editingStudent.telegram_chat_id || ""}
          onChange={(e) => onChange({ telegram_chat_id: e.target.value })}
        />
        <p className="text-[11px] text-slate-400 mt-1">
          If set, student/parent will receive automated attendance &amp; fee alerts.
        </p>
      </div>

      <div className="p-3.5 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-3">
        <div className="flex justify-between items-center gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-700">Session Status</p>
            <p className="text-[11px] text-slate-400">
              {isFinished ? "Marked as course completed" : "Currently active student"}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleStatus}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
              isFinished
                ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
                : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
            )}
          >
            {isFinished ? "Finished" : "Active"}
          </button>
        </div>

        {isFinished && (
          <div>
            <label className={labelCls}>End Date</label>
            <input
              type="date"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900"
              value={editingStudent.end_date ? editingStudent.end_date.split("T")[0] : ""}
              onChange={(e) => onChange({ end_date: e.target.value })}
            />
          </div>
        )}
      </div>
    </div>
  );
};
