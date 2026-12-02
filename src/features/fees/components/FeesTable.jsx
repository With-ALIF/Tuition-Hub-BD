import React, { useState } from "react";
import { Search, Download, CreditCard, ChevronUp, ChevronDown, Calendar, Clock, Trash2, Edit2, Users, Archive } from "lucide-react";
import { cn } from "../../../lib/utils";
export const FeesTable = ({ fees, activeTab = "active", onTabChange, activeCount = 0, archivedCount = 0, onDownloadPDF, onMarkAsPaid, onMarkAsUnpaid, onEditFee, onDeleteFee, onSort, sortConfig, searchTerm, onSearchChange }) => {
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    return (<div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="grid grid-cols-2 w-full lg:w-auto bg-slate-100 p-1 rounded-xl gap-1 shrink-0">
          <button type="button" onClick={() => onTabChange?.("active")} className={cn("inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer", activeTab === "active"
            ? "bg-white text-indigo-600 shadow-xs"
            : "text-slate-500 hover:text-slate-800")}>
            <Users className="w-3.5 h-3.5"/>
            <span>Active</span>
            <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold", activeTab === "active"
            ? "bg-indigo-50 text-indigo-600"
            : "bg-slate-200/70 text-slate-600")}>
              {activeCount}
            </span>
          </button>

          <button type="button" onClick={() => onTabChange?.("archive")} className={cn("inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer", activeTab === "archive"
            ? "bg-white text-indigo-600 shadow-xs"
            : "text-slate-500 hover:text-slate-800")}>
            <Archive className="w-3.5 h-3.5"/>
            <span>Archive</span>
            <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold", activeTab === "archive"
            ? "bg-indigo-50 text-indigo-600"
            : "bg-slate-200/70 text-slate-600")}>
              {archivedCount}
            </span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1 lg:justify-end">
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4"/>
            <input type="text" placeholder="Search student, month, or status..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 transition-all" value={searchTerm} onChange={(e) => onSearchChange(e.target.value)}/>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => onSort('amount')} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-700 hover:border-indigo-500/40 hover:text-indigo-600 transition-colors cursor-pointer">
              <span>Amount</span>
              {sortConfig?.key === 'amount' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3.5 h-3.5"/> : <ChevronDown className="w-3.5 h-3.5"/>)}
            </button>
            <button type="button" onClick={onDownloadPDF} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-700 hover:border-indigo-500/40 hover:text-indigo-600 transition-colors cursor-pointer" title="Export PDF report">
              <Download className="w-3.5 h-3.5"/>
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {fees.map((fee) => (<div key={fee.id} className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-4 sm:p-5 flex flex-col gap-3.5 hover:border-indigo-200 transition-all hover:shadow-md hover:shadow-indigo-500/5 group">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                  {fee.students?.photo ? (<img src={fee.students.photo} alt={fee.students.name} className="w-full h-full object-cover rounded-xl"/>) : (fee.students?.name?.charAt(0) || "S")}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors truncate">{fee.students?.name || "Student"}</h3>
                  <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider", fee.status === 'paid' ? "bg-emerald-50 text-emerald-700" :
                fee.status === 'unpaid' ? "bg-red-50 text-red-700" :
                    "bg-amber-50 text-amber-700")}>
                      {fee.status}
                    </span>
                    {fee.students?.status === "finished" && (<span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-600">
                        Archived
                      </span>)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button type="button" onClick={() => onEditFee(fee)} className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer" title="Edit payment record">
                  <Edit2 className="w-3.5 h-3.5"/>
                </button>
                <button type="button" onClick={() => setConfirmDeleteId(fee.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer" title="Delete payment record">
                  <Trash2 className="w-3.5 h-3.5"/>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between bg-slate-50/80 px-3.5 py-2.5 rounded-xl border border-slate-100">
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Amount</p>
                <p className="text-lg font-bold text-slate-900 tracking-tight">৳{Number(fee.amount).toLocaleString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0"/>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-medium text-slate-400">Fee Month</span>
                  <span className="text-xs font-semibold text-slate-700 truncate">
                    {fee.fee_month ? new Date(fee.fee_month + '-01').toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : 'N/A'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0"/>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-medium text-slate-400">Payment Date</span>
                  <span className="text-xs font-semibold text-slate-700 truncate">
                    {new Date(fee.payment_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {confirmDeleteId === fee.id ? (<div className="flex items-center gap-2 mt-auto p-2 bg-red-50 border border-red-200 rounded-xl">
                <span className="text-xs font-semibold text-red-700 flex-1 ml-1">Delete record?</span>
                <button type="button" onClick={() => {
                    onDeleteFee(fee.id);
                    setConfirmDeleteId(null);
                }} className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer">
                  Delete
                </button>
                <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 transition-all active:scale-95 cursor-pointer">
                  Cancel
                </button>
              </div>) : (fee.status === 'due' && (<div className="flex items-center gap-2 mt-auto pt-1">
                  <button type="button" onClick={() => onMarkAsPaid(fee.id)} className="flex-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all active:scale-95 cursor-pointer">
                    Mark Paid
                  </button>
                  <button type="button" onClick={() => onMarkAsUnpaid(fee.id)} className="flex-1 px-3 py-2 bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600 rounded-xl text-xs font-semibold transition-all active:scale-95 cursor-pointer">
                    Mark Unpaid
                  </button>
                </div>))}
          </div>))}
      </div>

      {fees.length === 0 && (<div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-slate-200/70 text-center">
          {activeTab === "archive" ? (<>
              <Archive className="w-12 h-12 text-slate-300 mb-3"/>
              <p className="text-base font-bold text-slate-900">No archived fee records</p>
              <p className="text-slate-500 text-xs mt-1">Fee records for students with a completed session will appear here automatically</p>
            </>) : (<>
              <CreditCard className="w-12 h-12 text-slate-300 mb-3"/>
              <p className="text-base font-bold text-slate-900">No records found</p>
              <p className="text-slate-500 text-xs mt-1">Try adjusting your search or record a new payment</p>
            </>)}
        </div>)}
    </div>);
};
