import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { AttendanceItem } from "./AttendanceItem";
export const RecentAttendance = ({ activity }) => (<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full flex flex-col">
    <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between shrink-0">
      <h2 className="text-sm font-bold text-slate-900">Recent attendance</h2>
      <Link href="/attendance" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
        View all
      </Link>
    </div>
    <div className="px-5 py-1 flex-1 overflow-y-auto">
      {activity.length ? (<div className="divide-y divide-slate-100">
          {activity.map((act, idx) => (<AttendanceItem key={idx} activity={act}/>))}
        </div>) : (<p className="text-center text-sm text-slate-500 py-10">No recent activity</p>)}
    </div>
  </motion.div>);
