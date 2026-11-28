import React from "react";
import { format, parseISO } from "date-fns";
export const ReportHeader = ({ reportMonth }) => {
    return (<div className="p-6 border-b border-slate-100 bg-slate-50/30">
      <h2 className="text-xl font-bold text-slate-900">Monthly Attendance Report</h2>
      <p className="text-sm text-slate-500 mt-1">
        Overview of attendance for {format(parseISO(`${reportMonth}-01`), "MMMM yyyy")}
      </p>
    </div>);
};
