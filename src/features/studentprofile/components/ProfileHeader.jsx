import React from "react";
import Link from "next/link";
import { ChevronLeft, Download, MessageCircle, Palmtree, Play } from "lucide-react";
import {
  buildStudentAttendanceWhatsAppUrl,
  buildStudentPaymentWhatsAppUrl,
} from "../utils/whatsappMessage";

export const ProfileHeader = ({ student, stats, fees, onDownloadFull, onToggleVacation, togglingVacation }) => {
  const attendanceUrl = buildStudentAttendanceWhatsAppUrl(student, stats);
  const paymentUrl = buildStudentPaymentWhatsAppUrl(student, fees);
  const isOnVacation = student.status === "vacation";
  const isFinished = student.status === "finished";

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <Link
          href="/students"
          aria-label="Back to students"
          className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-xs flex items-center justify-center transition-all text-slate-600 active:scale-95 shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Student Profile
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Detailed overview of {student.name}&apos;s records.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        {attendanceUrl ? (
          <a
            href={attendanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Send Attendance</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Add student phone number to send WhatsApp message"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-slate-200 text-slate-400 rounded-xl text-xs font-semibold whitespace-nowrap cursor-not-allowed"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Send Attendance</span>
          </button>
        )}

        {paymentUrl ? (
          <a
            href={paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Send Payment</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Add student phone number to send WhatsApp message"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-slate-200 text-slate-400 rounded-xl text-xs font-semibold whitespace-nowrap cursor-not-allowed"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Send Payment</span>
          </button>
        )}

        {!isFinished && onToggleVacation && (
          <button
            type="button"
            onClick={onToggleVacation}
            disabled={togglingVacation}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer disabled:opacity-60 ${
              isOnVacation
                ? "bg-amber-500 hover:bg-amber-600 text-white"
                : "bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200"
            }`}
          >
            {isOnVacation ? (
              <Play className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Palmtree className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {togglingVacation
                ? "Updating..."
                : isOnVacation
                  ? "Vacation Off (Resume)"
                  : "Vacation On"}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onDownloadFull}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>Download full report</span>
        </button>
      </div>
    </header>
  );
};
