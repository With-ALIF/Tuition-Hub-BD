import React from "react";
import { motion } from "motion/react";
import { Clock, Download } from "lucide-react";
export const AttendanceProgress = ({ progressPercentage, monthsCompleted, lecturesPerMonth, currentCycleAttendance, totalPresent, onDownload, onDownloadRunning, }) => (<div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 sm:p-5 h-full flex flex-col justify-between">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 shrink-0 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
          <Clock className="w-4 h-4"/>
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900">Attendance progress</h3>
          <p className="text-xs text-slate-400 leading-snug">Current academic cycle tracking</p>
        </div>
      </div>

      <div className="bg-indigo-50 px-3 py-1.5 rounded-xl flex sm:block items-center justify-between sm:text-center shrink-0">
        <span className="text-[11px] sm:text-[10px] font-medium text-indigo-500 sm:block">Cycle progress</span>
        <p className="text-sm font-bold text-indigo-600 leading-tight">
          {currentCycleAttendance} <span className="text-slate-400 text-xs font-medium">/ {lecturesPerMonth}</span>
        </p>
      </div>
    </div>

    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-5">
      <button onClick={onDownload} className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-[11px] sm:text-xs font-semibold transition-all active:scale-95 whitespace-nowrap cursor-pointer" title="Download full cumulative attendance ledger">
        <Download className="w-3.5 h-3.5 shrink-0"/>
        <span className="sm:hidden">Full history</span>
        <span className="hidden sm:inline">Download full history</span>
      </button>
      <button onClick={onDownloadRunning} className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[11px] sm:text-xs font-semibold transition-all shadow-xs active:scale-95 whitespace-nowrap cursor-pointer" title="Download running cycle progress report with routine days">
        <Download className="w-3.5 h-3.5 shrink-0"/>
        <span className="sm:hidden">Active month</span>
        <span className="hidden sm:inline">Download active month</span>
      </button>
    </div>

    <div className="mb-4">
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercentage}%` }} className="h-full bg-indigo-600 rounded-full"/>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mt-2">
        <p className="text-xs text-slate-500 font-medium">{monthsCompleted} months completed</p>
        <p className="text-xs text-indigo-600 font-medium">
          {lecturesPerMonth - currentCycleAttendance} more to next month
        </p>
      </div>
    </div>

    <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100">
      <p className="text-xs text-slate-500 font-medium mb-1">Total lectures attended</p>
      <p className="text-2xl font-bold text-indigo-600 tracking-tight">{totalPresent}</p>
    </div>
  </div>);
