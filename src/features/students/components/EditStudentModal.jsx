import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UserCog, X } from "lucide-react";
import { EditPhotoSection } from "./edit/EditPhotoSection";
import { EditBasicInfoSection } from "./edit/EditBasicInfoSection";
import { EditClassScheduleSection } from "./edit/EditClassScheduleSection";
import { EditContactStatusSection } from "./edit/EditContactStatusSection";

export const EditStudentModal = ({ isOpen, onClose, onSave, student }) => {
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    if (student) setEditingStudent({ ...student });
  }, [student]);

  const handleUpdate = (updates) => {
    setEditingStudent((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingStudent) return;
    const success = await onSave(editingStudent);
    if (success) onClose();
  };

  if (!editingStudent) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-100 w-full max-w-2xl overflow-hidden max-h-[90dvh] sm:max-h-[88dvh] flex flex-col"
          >
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <UserCog className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Edit Student</h2>
                  <p className="text-xs text-slate-400">
                    Update {editingStudent.name}&apos;s profile and status.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
              <div className="p-5 space-y-5 overflow-y-auto flex-1">
                <EditPhotoSection editingStudent={editingStudent} onChange={handleUpdate} />
                <EditBasicInfoSection editingStudent={editingStudent} onChange={handleUpdate} />
                <div className="pt-2 border-t border-slate-100">
                  <EditClassScheduleSection editingStudent={editingStudent} onChange={handleUpdate} />
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <EditContactStatusSection editingStudent={editingStudent} onChange={handleUpdate} />
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-indigo-600 text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-xs cursor-pointer"
                >
                  Update Student
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
