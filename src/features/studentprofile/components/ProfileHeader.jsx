import React from "react";
import Link from "next/link";
import { ChevronLeft, Download } from "lucide-react";
export const ProfileHeader = ({ student, onDownloadFull }) => (<header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div className="flex items-center gap-3.5">
      <Link href="/students" aria-label="Back to students" className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-xs flex items-center justify-center transition-all text-slate-600 active:scale-95 shrink-0">
        <ChevronLeft className="w-4 h-4"/>
      </Link>
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">Student Profile</h1>
        <p className="text-slate-500 text-xs mt-0.5">Detailed overview of {student.name}&apos;s records.</p>
      </div>
    </div>

    <button onClick={onDownloadFull} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95 whitespace-nowrap w-full sm:w-auto cursor-pointer">
      <Download className="w-3.5 h-3.5"/>
      Download full report
    </button>
  </header>);
