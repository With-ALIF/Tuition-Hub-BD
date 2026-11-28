import React from "react";
import { Upload, Users } from "lucide-react";
import { cn } from "../../../../lib/utils";

export const EditPhotoSection = ({ editingStudent, onChange }) => {
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => onChange({ photo: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center gap-4 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-100">
      {editingStudent.photo ? (
        <img
          src={editingStudent.photo}
          alt="Preview"
          className={cn(
            "w-16 h-16 rounded-2xl object-cover border-2 transition-colors shrink-0",
            editingStudent.status === "finished" ? "border-amber-200" : "border-indigo-100"
          )}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
          <Users className="w-6 h-6" />
        </div>
      )}

      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2">
          <label className="inline-flex items-center gap-1.5 cursor-pointer bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors">
            <Upload className="w-3.5 h-3.5 text-indigo-600" />
            <span>Upload Photo</span>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>
          {editingStudent.photo && (
            <button
              type="button"
              onClick={() => onChange({ photo: "" })}
              className="text-xs text-red-500 hover:text-red-600 font-medium cursor-pointer"
            >
              Remove
            </button>
          )}
        </div>
        <input
          type="text"
          placeholder="Or paste photo URL here..."
          className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-xs text-slate-700"
          value={editingStudent.photo?.startsWith("data:") ? "" : editingStudent.photo || ""}
          onChange={(e) => onChange({ photo: e.target.value })}
        />
      </div>
    </div>
  );
};
