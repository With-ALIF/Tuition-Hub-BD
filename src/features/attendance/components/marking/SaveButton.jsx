import React from "react";
import { Save } from "lucide-react";

export const SaveButton = ({ onSave, saving }) => {
  return (
    <div className="fixed bottom-[52px] inset-x-0 md:static z-30 bg-white/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none px-4 py-2.5 md:p-0 border-t border-slate-200/80 md:border-none flex justify-end shadow-[0_-4px_16px_rgba(15,23,42,0.05)] md:shadow-none">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 shadow-lg shadow-indigo-600/20 active:scale-95 cursor-pointer"
      >
        <Save className="w-4 h-4" />
        <span>{saving ? "Saving..." : "Save Attendance"}</span>
      </button>
    </div>
  );
};
