import React from "react";
import { Phone, MapPin, Calendar, CreditCard } from "lucide-react";
import { cn } from "../../../lib/utils";
export const ProfileCard = ({ student }) => {
    const isFinished = student.status === "finished";
    const isOnVacation = student.status === "vacation";
    return (<div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className={cn("h-28 relative overflow-hidden transition-colors duration-500", isFinished
            ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500"
            : isOnVacation
                ? "bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500"
                : "bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500")}>
        <div className="absolute right-4 bottom-3 w-7 h-7 rounded-full bg-white/95 shadow-sm flex items-center justify-center">
          <span className={cn("w-2.5 h-2.5 rounded-full", isFinished ? "bg-orange-500" : isOnVacation ? "bg-sky-500" : "bg-emerald-500")}/>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="-mt-11 mb-3 relative inline-block">
          <div className="w-20 h-20 rounded-2xl bg-white p-1 shadow-md border border-slate-100">
            {student.photo ? (<img src={student.photo} alt={student.name} className="w-full h-full rounded-xl object-cover" referrerPolicy="no-referrer"/>) : (<div className="w-full h-full rounded-xl bg-slate-100 flex items-center justify-center text-2xl font-bold text-slate-400">
                {student.name.charAt(0)}
              </div>)}
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 tracking-tight">{student.name}</h2>
        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium">
            {student.class}
          </span>
          <span className="px-2.5 py-0.5 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
            {student.subject || "No Subject"}
          </span>
          <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", isFinished
            ? "bg-amber-50 text-amber-700 border border-amber-200/80"
            : isOnVacation
                ? "bg-sky-50 text-sky-700 border border-sky-200/80"
                : "bg-emerald-50 text-emerald-700 border border-emerald-200/80")}>
            {isFinished ? "Finished" : isOnVacation ? "On Vacation" : "Active"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-5 border-t border-slate-100 mt-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <Phone className="w-4 h-4"/>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium">Phone</p>
              <a href={`https://wa.me/${student.phone.replace(/[^0-9]/g, "").replace(/^0/, "880")}`} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-800 hover:text-indigo-600 transition-colors truncate block">
                {student.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <MapPin className="w-4 h-4"/>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium">Address</p>
              <p className="text-sm font-semibold text-slate-800 truncate">
                {student.address || "Not Provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <Calendar className="w-4 h-4"/>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium">Joined on</p>
              <p className="text-sm font-semibold text-slate-800 truncate">
                {new Date(student.join_date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
              <CreditCard className="w-4 h-4"/>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium">Monthly fee</p>
              <p className="text-sm font-bold text-emerald-600">৳{student.monthly_fee}</p>
            </div>
          </div>
        </div>
      </div>
    </div>);
};
