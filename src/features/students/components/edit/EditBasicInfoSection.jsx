import React from "react";
import { STUDENT_CLASSES } from "../../constants";

const inputCls =
  "w-full px-3.5 py-2.5 text-sm bg-slate-50/80 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

export const EditBasicInfoSection = ({ editingStudent, onChange }) => {
  return (
    <div className="space-y-3.5">
      <div>
        <label className={labelCls}>Full Name</label>
        <input
          required
          type="text"
          className={inputCls}
          value={editingStudent.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className={labelCls}>Class</label>
          <select
            required
            className={inputCls}
            value={editingStudent.class}
            onChange={(e) => onChange({ class: e.target.value })}
          >
            <option value="" disabled>
              Select Class
            </option>
            {STUDENT_CLASSES.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Subject</label>
          <input
            required
            type="text"
            className={inputCls}
            value={editingStudent.subject}
            onChange={(e) => onChange({ subject: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Address</label>
        <textarea
          required
          rows={2}
          className={`${inputCls} resize-none`}
          value={editingStudent.address || ""}
          onChange={(e) => onChange({ address: e.target.value })}
        />
      </div>
    </div>
  );
};
