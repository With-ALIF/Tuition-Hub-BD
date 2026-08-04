import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Wallet, AlertCircle, Loader2 } from "lucide-react";
import { Student } from "../types/fee.types";
import { getNextPaymentDate } from "../../../utils/dateUtils";
import { createWallet } from "../services/feeService";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  newPayment: {
    student_id: string;
    amount: number;
    payment_date: string;
    fee_month: string;
    status: 'paid' | 'due';
    wallet_id?: string | null;
  };
  setNewPayment: (payment: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  isEditing?: boolean;
  wallets?: any[];
  onRefreshWallets?: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  students,
  newPayment,
  setNewPayment,
  onSubmit,
  isEditing = false,
  wallets = [],
  onRefreshWallets
}) => {
  const [isAddingWallet, setIsAddingWallet] = useState(false);
  const [newWalletName, setNewWalletName] = useState("");
  const [newWalletType, setNewWalletType] = useState("other");
  const [isSavingWallet, setIsSavingWallet] = useState(false);
  const [walletError, setWalletError] = useState("");

  const handleCreateWallet = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!newWalletName.trim()) {
      setWalletError("Wallet name is required");
      return;
    }
    setWalletError("");
    setIsSavingWallet(true);
    try {
      const created = await createWallet(newWalletName, undefined, newWalletType);
      if (onRefreshWallets) {
        await onRefreshWallets();
      }
      setNewPayment({
        ...newPayment,
        wallet_id: created.id
      });
      setIsAddingWallet(false);
      setNewWalletName("");
      setNewWalletType("other");
    } catch (err: any) {
      console.error("Error creating wallet:", err);
      setWalletError(err.message || "Failed to create wallet");
    } finally {
      setIsSavingWallet(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col my-8"
          >
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center shrink-0">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isEditing ? "Edit Payment Record" : "Record Payment"}
              </h2>
              <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            <form onSubmit={onSubmit} className="flex flex-col overflow-hidden">
              <div className="p-6 space-y-4 overflow-y-auto max-h-[60vh]">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Student</label>
                  <select 
                    required
                    className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none dark:text-white"
                    value={newPayment.student_id}
                    onChange={e => {
                      const student = students.find(s => s.id === e.target.value);
                      setNewPayment({
                        ...newPayment, 
                        student_id: e.target.value,
                        amount: student?.monthly_fee || 0
                      });
                    }}
                  >
                    <option value="">Choose a student...</option>
                    {students
                      .filter(s => s.status !== 'finished' || s.id === newPayment.student_id)
                      .map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.class})</option>
                      ))
                    }
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Amount ($)</label>
                  <input 
                    required
                    type="number" 
                    className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none dark:text-white"
                    value={newPayment.amount}
                    onChange={e => setNewPayment({...newPayment, amount: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Fee Month</label>
                  <input 
                    required
                    type="month" 
                    className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none dark:text-white"
                    value={newPayment.fee_month}
                    onChange={e => setNewPayment({...newPayment, fee_month: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Payment Date</label>
                  <input 
                    required
                    type="date" 
                    className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none dark:text-white"
                    value={newPayment.payment_date}
                    onChange={e => setNewPayment({...newPayment, payment_date: e.target.value})}
                  />
                  {newPayment.student_id && (
                     <p className="text-xs text-emerald-600 mt-1">
                       Recommended date based on joining: {
                         getNextPaymentDate(students.find(s => s.id === newPayment.student_id)?.join_date || new Date().toISOString()).toLocaleDateString()
                       }
                     </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Status</label>
                  <div className="flex gap-4 mb-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        checked={newPayment.status === 'paid'}
                        onChange={() => setNewPayment({...newPayment, status: 'paid'})}
                        className="accent-emerald-600"
                      />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Paid</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        checked={newPayment.status === 'due'}
                        onChange={() => setNewPayment({...newPayment, status: 'due'})}
                        className="accent-emerald-600"
                      />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Due</span>
                    </label>
                  </div>
                </div>

                {/* Wallet Selection Field */}
                <div className="border-t border-slate-100 dark:border-slate-700/60 pt-3">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Payment Method (Wallet) <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsAddingWallet(!isAddingWallet)}
                      className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Wallet
                    </button>
                  </div>

                  {!isAddingWallet ? (
                    <select
                      className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none dark:text-white"
                      value={newPayment.wallet_id || ""}
                      onChange={e => setNewPayment({ ...newPayment, wallet_id: e.target.value || null })}
                    >
                      <option value="">Select a Wallet / Method...</option>
                      {wallets.map(w => (
                        <option key={w.id} value={w.id}>
                          {w.name} ({w.type.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-700 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Create New Wallet</span>
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddingWallet(false);
                            setWalletError("");
                          }}
                          className="text-[10px] font-bold text-slate-400 hover:text-slate-600"
                        >
                          Cancel
                        </button>
                      </div>

                      {walletError && (
                        <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 dark:bg-red-500/10 p-2 rounded-lg border border-red-100 dark:border-red-500/20">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{walletError}</span>
                        </div>
                      )}

                      <div>
                        <input
                          type="text"
                          placeholder="e.g. Bkash Personal, Cash, Rocket"
                          value={newWalletName}
                          onChange={e => setNewWalletName(e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-emerald-500 dark:text-white"
                        />
                      </div>

                      <div className="flex gap-2">
                        <select
                          value={newWalletType}
                          onChange={e => setNewWalletType(e.target.value)}
                          className="flex-1 px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none dark:text-white"
                        >
                          <option value="other">Other</option>
                          <option value="cash">Cash</option>
                          <option value="bkash">Bkash</option>
                          <option value="nagad">Nagad</option>
                          <option value="rocket">Rocket</option>
                          <option value="bank">Bank</option>
                        </select>

                        <button
                          type="button"
                          disabled={isSavingWallet}
                          onClick={handleCreateWallet}
                          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-bold flex items-center gap-1 disabled:opacity-50"
                        >
                          {isSavingWallet ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            "Save"
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 dark:border-slate-700 flex gap-3 shrink-0">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-3 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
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
