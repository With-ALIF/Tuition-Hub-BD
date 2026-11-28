import React from "react";
import { Plus } from "lucide-react";
export const FeesHeader = ({ onRecordPayment }) => {
    return (<header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Tuition Fees</h1>
        <p className="text-slate-500 mt-0.5 text-xs md:text-sm">Track payments, manage dues, and export financial reports.</p>
      </div>
      <button type="button" onClick={onRecordPayment} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all shadow-sm shadow-indigo-600/20 active:scale-95 w-full sm:w-auto cursor-pointer">
        <Plus className="w-4 h-4"/>
        <span>Record Payment</span>
      </button>
    </header>);
};
