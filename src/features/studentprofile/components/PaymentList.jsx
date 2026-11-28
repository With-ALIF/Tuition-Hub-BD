import React from "react";
import { CreditCard } from "lucide-react";
import { cn } from "../../../lib/utils";
export const PaymentList = ({ fees }) => (<div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 h-full flex flex-col">
    <div className="flex items-center gap-3 mb-4 shrink-0">
      <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
        <CreditCard className="w-4 h-4"/>
      </div>
      <div>
        <h3 className="text-sm font-bold text-slate-900">Payment history</h3>
        <p className="text-xs text-slate-400">Financial transaction logs</p>
      </div>
    </div>

    <div className="space-y-3 flex-1 flex flex-col">
      {fees.map((fee, idx) => (<div key={idx} className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-100">
          <div className="flex items-center gap-3">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0", fee.status === "paid" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600")}>
              <CreditCard className="w-4 h-4"/>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">৳{fee.amount}</p>
              <p className="text-[11px] text-slate-400">
                {new Date(fee.payment_date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        })}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide", fee.status === "paid" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600")}>
              {fee.status}
            </span>
            <p className="text-[10px] text-slate-400 mt-0.5">Confirmed</p>
          </div>
        </div>))}

      {fees.length === 0 && (<div className="flex-1 flex items-center justify-center text-center py-8 bg-slate-50/40 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs text-slate-400 font-medium">No payment records found.</p>
        </div>)}
    </div>
  </div>);
