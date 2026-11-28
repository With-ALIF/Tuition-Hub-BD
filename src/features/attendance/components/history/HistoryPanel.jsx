import React, { useState } from "react";
import { motion } from "motion/react";
import { LayoutGrid, Calendar as CalendarIcon } from "lucide-react";
import { StudentList } from "./StudentList";
import { StudentHeader } from "./StudentHeader";
import { MonthTabs } from "./MonthTabs";
import { RecordCard } from "./RecordCard";
import { EmptyState } from "./EmptyState";
import { CalendarView } from "../calendar/CalendarView";
import { groupByMonth } from "../../utils/groupByMonth";
import { cn } from "../../../../lib/utils";

export const HistoryPanel = ({
  students,
  studentHistory,
  selectedStudentId,
  setSelectedStudentId,
  fetchingHistory,
  selectedMonth,
  setSelectedMonth,
}) => {
  const [viewType, setViewType] = useState("list");
  const grouped = groupByMonth(studentHistory);
  const months = Object.keys(grouped);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  return (
    <motion.div
      key="history"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:h-[calc(100vh-13.5rem)] lg:min-h-[460px]"
    >
      <div className="lg:col-span-4 lg:h-full lg:min-h-0">
        <StudentList
          students={students}
          selectedStudentId={selectedStudentId}
          setSelectedStudentId={setSelectedStudentId}
        />
      </div>

      <div className="lg:col-span-8 lg:h-full lg:min-h-0">
        {selectedStudentId && selectedStudent ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
            <StudentHeader student={selectedStudent} />

            <div className="px-5 py-2.5 border-b border-slate-100 flex items-center justify-between shrink-0">
              <p className="text-xs font-semibold text-slate-500">View mode</p>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setViewType("list")}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                    viewType === "list"
                      ? "bg-white text-emerald-600 shadow-xs"
                      : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>List</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewType("calendar")}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                    viewType === "calendar"
                      ? "bg-white text-indigo-600 shadow-xs"
                      : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>Calendar</span>
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              {fetchingHistory ? (
                <div className="flex items-center justify-center h-48">
                  <div className="w-9 h-9 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : studentHistory.length > 0 ? (
                viewType === "list" ? (
                  <>
                    <MonthTabs
                      months={months}
                      selectedMonth={selectedMonth}
                      setSelectedMonth={setSelectedMonth}
                    />
                    <div className="flex-1 overflow-y-auto p-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {grouped[selectedMonth]?.map((record) => (
                          <RecordCard key={record.id} record={record} />
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 overflow-y-auto">
                    <CalendarView
                      records={studentHistory}
                      students={students}
                      fallbackStudent={selectedStudent}
                    />
                  </div>
                )
              ) : (
                <EmptyState type="no-records" />
              )}
            </div>
          </div>
        ) : (
          <EmptyState type="no-student" />
        )}
      </div>
    </motion.div>
  );
};
