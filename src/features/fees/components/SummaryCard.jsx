import React from "react";
import { CheckCircle2, Receipt } from "lucide-react";

export const SummaryCard = ({ fees }) => {
    const paidFees = fees.filter(f => f.status === 'paid');
    const dueFees = fees.filter(f => f.status === 'due');
    const totalCollected = paidFees.reduce((acc, f) => acc + Number(f.amount), 0);

    return (<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">Total Collected</span>
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4"/>
          </div>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">৳{totalCollected.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">Payment Records</span>
          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <Receipt className="w-4 h-4"/>
          </div>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">{fees.length}</p>
          <p className="text-xs text-slate-500 mt-1">
            {paidFees.length} paid · {dueFees.length} due
          </p>
        </div>
      </div>
    </div>);
};
