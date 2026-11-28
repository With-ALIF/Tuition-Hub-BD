import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, UserPlus, Users, X } from "lucide-react";
import { cn } from "../../../lib/utils";
import { STUDENT_CLASSES } from "../constants";

const INITIAL_STATE = {
  name: "",
  class: "",
  phone: "",
  subject: "",
  address: "",
  monthly_fee: 0,
  lectures_per_month: 12,
  lectures_per_week: 3,
  class_days: [],
  class_time: "10:00",
  join_date: new Date().toISOString().split("T")[0],
  photo: "",
  batch: "",
  telegram_chat_id: "",
};

const inputCls =
  "w-full px-3.5 py-2.5 text-sm bg-slate-50/80 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 placeholder:text-slate-400";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

export const AddStudentModal = ({ isOpen, onClose, onSave }) => {
  const [newStudent, setNewStudent] = useState(INITIAL_STATE);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setNewStudent((prev) => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSave(newStudent);
    if (success) {
      onClose();
      setNewStudent({
        ...INITIAL_STATE,
        join_date: new Date().toISOString().split("T")[0],
      });
    }
  };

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
                  <UserPlus className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Add New Student</h2>
                  <p className="text-xs text-slate-400">Enter student profile, fee, and schedule.</p>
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
                {/* Photo Section */}
                <div className="flex items-center gap-4 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-100">
                  {newStudent.photo ? (
                    <img
                      src={newStudent.photo}
                      alt="Preview"
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 shrink-0"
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
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhotoUpload}
                        />
                      </label>
                      {newStudent.photo && (
                        <button
                          type="button"
                          onClick={() => setNewStudent({ ...newStudent, photo: "" })}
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
                      value={newStudent.photo?.startsWith("data:") ? "" : newStudent.photo}
                      onChange={(e) => setNewStudent({ ...newStudent, photo: e.target.value })}
                    />
                  </div>
                </div>

                {/* Basic Info */}
                <div className="space-y-3.5">
                  <div>
                    <label className={labelCls}>Full Name</label>
                    <input
                      required
                      type="text"
                      className={inputCls}
                      placeholder="Enter student full name"
                      value={newStudent.name}
                      onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className={labelCls}>Class</label>
                      <select
                        required
                        className={inputCls}
                        value={newStudent.class}
                        onChange={(e) => setNewStudent({ ...newStudent, class: e.target.value })}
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
                        placeholder="e.g. Mathematics"
                        className={inputCls}
                        value={newStudent.subject}
                        onChange={(e) => setNewStudent({ ...newStudent, subject: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Address</label>
                    <textarea
                      required
                      rows={2}
                      className={`${inputCls} resize-none`}
                      placeholder="Enter full address"
                      value={newStudent.address}
                      onChange={(e) => setNewStudent({ ...newStudent, address: e.target.value })}
                    />
                  </div>
                </div>

                {/* Fee & Schedule */}
                <div className="pt-2 border-t border-slate-100 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className={labelCls}>Monthly Fee (৳)</label>
                      <input
                        required
                        type="number"
                        className={`${inputCls} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
                        placeholder="0"
                        value={newStudent.monthly_fee === 0 ? "" : newStudent.monthly_fee}
                        onChange={(e) =>
                          setNewStudent({
                            ...newStudent,
                            monthly_fee: e.target.value === "" ? 0 : Number(e.target.value),
                          })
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
                          newStudent.lectures_per_month === 0 ? "" : newStudent.lectures_per_month
                        }
                        onChange={(e) =>
                          setNewStudent({
                            ...newStudent,
                            lectures_per_month:
                              e.target.value === "" ? 0 : Number(e.target.value),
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
                          newStudent.lectures_per_week === 0 ? "" : newStudent.lectures_per_week
                        }
                        onChange={(e) =>
                          setNewStudent({
                            ...newStudent,
                            lectures_per_week:
                              e.target.value === "" ? 0 : Number(e.target.value),
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
                    <div className="sm:col-span-8">
                      <label className={labelCls}>Class Days</label>
                      <div className="grid grid-cols-7 gap-1.5">
                        {["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => {
                              const days = newStudent.class_days.includes(day)
                                ? newStudent.class_days.filter((d) => d !== day)
                                : [...newStudent.class_days, day];
                              setNewStudent({ ...newStudent, class_days: days });
                            }}
                            className={cn(
                              "py-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer",
                              newStudent.class_days.includes(day)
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
                        value={newStudent.class_time}
                        onChange={(e) =>
                          setNewStudent({ ...newStudent, class_time: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Contact & Joining */}
                <div className="pt-2 border-t border-slate-100 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className={labelCls}>Phone Number</label>
                      <input
                        required
                        type="tel"
                        className={inputCls}
                        placeholder="e.g. 01712000000"
                        value={newStudent.phone}
                        onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Joining Date</label>
                      <input
                        required
                        type="date"
                        className={inputCls}
                        value={newStudent.join_date}
                        onChange={(e) =>
                          setNewStudent({ ...newStudent, join_date: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Telegram Chat ID (Optional)</label>
                    <input
                      type="text"
                      className={inputCls}
                      placeholder="e.g. 129384729"
                      value={newStudent.telegram_chat_id || ""}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, telegram_chat_id: e.target.value })
                      }
                    />
                    <p className="text-[11px] text-slate-400 mt-1">
                      If set, student/parent will receive automated attendance &amp; fee alerts.
                    </p>
                  </div>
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
                  Save Student
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
