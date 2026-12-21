import React from "react";
import Link from "next/link";
import {
  Phone,
  BookOpen,
  Edit2,
  Trash2,
  Calendar,
  Layers,
} from "lucide-react";
import { cn, toStudentSlug } from "../../../lib/utils";

export const StudentCard = ({ student, onEdit, onDelete }) => {
  const isFinished = student.status === "finished";
  const isOnVacation = student.status === "vacation";
  const profileUrl = `/students/${toStudentSlug(student.name) || student.id}`;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all group flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <Link href={profileUrl} className="shrink-0">
            {student.photo ? (
              <img
                src={student.photo}
                alt={student.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-slate-100"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg ring-2 ring-slate-100">
                {student.name.charAt(0)}
              </div>
            )}
          </Link>
          <div className="min-w-0">
            <Link href={profileUrl} className="group/name block max-w-full">
              <h3 className="font-bold text-slate-900 group-hover/name:text-indigo-600 transition-colors truncate text-base">
                {student.name}
              </h3>
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full text-[11px] font-semibold",
                  isFinished
                    ? "bg-amber-50 text-amber-700 border border-amber-200/70"
                    : isOnVacation
                      ? "bg-sky-50 text-sky-700 border border-sky-200/70"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                )}
              >
                {isFinished ? "Finished" : isOnVacation ? "On Vacation" : "Active"}
              </span>
              <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(student.join_date).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 bg-slate-50/70 rounded-xl p-3.5 border border-slate-100 flex-1">
        <div className="min-w-0 pr-2 border-r border-slate-200/70 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 mb-1.5">
            <BookOpen className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span className="truncate">Class &amp; Subject</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900 leading-snug break-words">{student.class}</p>
            <p className="text-[11px] text-slate-500 leading-snug break-words mt-0.5">
              {student.subject || "General"}
            </p>
          </div>
        </div>

        <div className="min-w-0 pl-1 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 mb-1.5">
            <Layers className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">Monthly Fee</span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 leading-tight">
              ৳{student.monthly_fee}
              <span className="text-[11px] font-normal text-slate-400"> /mo</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <a
          href={`https://wa.me/${student.phone.replace(/[^0-9]/g, "").replace(/^0/, "880")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-indigo-600 transition-colors min-w-0"
        >
          <span className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <Phone className="w-3.5 h-3.5" />
          </span>
          <span className="truncate">{student.phone}</span>
        </a>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(student)}
            aria-label={`Edit ${student.name}`}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all cursor-pointer"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(student.id)}
            aria-label={`Delete ${student.name}`}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
