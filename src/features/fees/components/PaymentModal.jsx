import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CreditCard, Calendar } from "lucide-react";
import { getNextPaymentDate } from "../../../utils/dateUtils";
import { cn } from "../../../lib/utils";

export const PaymentModal = ({
  isOpen,
  onClose,
  students,
  newPayment,
  setNewPayment,
  onSubmit,
  isEditing = false,
}) => {
  const selectedStudent = students.find((s) => s.id === newPayment.student_id);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-2xl w-full max-w-md overflow-hidden flex flex-col my-8"
          >
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">
                    {isEditing ? "Edit Payment" : "Record Payment"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEditing ? "Update existing fee details" : "Log a student fee transaction"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={onSubmit} className="flex flex-col overflow-hidden">
              <div className="p-5 space-y-4 overflow-y-auto max-h-[65vh]">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Student
                  </label>
                  <select
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 outline-none transition-all"
                    value={newPayment.student_id}
                    onChange={(e) => {
                      const student = students.find((s) => s.id === e.target.value);
                      setNewPayment({
                        ...newPayment,
                        student_id: e.target.value,
                        amount: student?.monthly_fee || 0,
                      });
                    }}
                  >
                    <option value="">Choose a student...</option>
                    {students
                      .filter((s) => s.status !== "finished" || s.id === newPayment.student_id)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.class})
                        </option>
                      ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Amount (BDT)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                        ৳
                      </span>
                      <input
                        required
                        type="number"
                        min="0"
                        className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 outline-none transition-all"
                        value={newPayment.amount}
                        onChange={(e) =>
                          setNewPayment({ ...newPayment, amount: Number(e.target.value) })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Status
                    </label>
                    <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl gap-1">
                      <button
                        type="button"
                        onClick={() => setNewPayment({ ...newPayment, status: "paid" })}
                        className={cn(
                          "py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                          newPayment.status === "paid"
                            ? "bg-white text-indigo-600 shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        )}
                      >
                        Paid
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewPayment({ ...newPayment, status: "due" })}
                        className={cn(
                          "py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                          newPayment.status === "due"
                            ? "bg-white text-amber-600 shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        )}
                      >
                        Due
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Fee Month
                    </label>
                    <input
                      required
                      type="month"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 outline-none transition-all"
                      value={newPayment.fee_month}
                      onChange={(e) =>
                        setNewPayment({ ...newPayment, fee_month: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Payment Date
                    </label>
                    <input
                      required
                      type="date"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 outline-none transition-all"
                      value={newPayment.payment_date}
                      onChange={(e) =>
                        setNewPayment({ ...newPayment, payment_date: e.target.value })
                      }
                    />
                  </div>
                </div>

                {selectedStudent && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50/70 border border-indigo-100 rounded-xl text-xs text-indigo-700">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Recommended date:{" "}
                      <strong className="font-semibold">
                        {getNextPaymentDate(
                          selectedStudent.join_date || new Date().toISOString()
                        ).toLocaleDateString()}
                      </strong>
                    </span>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/50 flex gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20 cursor-pointer"
                >
                  {isEditing ? "Update Record" : "Save Payment"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
