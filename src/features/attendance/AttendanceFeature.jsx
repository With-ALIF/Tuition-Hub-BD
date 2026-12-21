import React from "react";
import { useAttendancePage } from "@/src/features/attendance/hooks/useAttendancePage";
import { useStudents } from "@/src/features/attendance/hooks/useStudents";
import { useAttendanceHistory } from "@/src/features/attendance/hooks/useAttendanceHistory";
import { useAllAttendanceHistory } from "@/src/features/attendance/hooks/useAllAttendanceHistory";
import { AttendanceLayout } from "./components/layout/AttendanceLayout";
import { AttendancePanel } from "./components/marking/AttendancePanel";
import { HistoryPanel } from "./components/history/HistoryPanel";
import { CalendarView } from "./components/calendar/CalendarView";

export const AttendanceFeature = () => {
  const page = useAttendancePage();
  const { students, loading: studentsLoading } = useStudents();
  const activeStudents = students.filter((s) => s.status !== "finished" && s.status !== "vacation");
  const { history: studentHistory, loading: fetchingHistory } =
    useAttendanceHistory(page.selectedStudentId, page.activeTab);
  const { history: allHistory, loading: allHistoryLoading } =
    useAllAttendanceHistory(page.activeTab);

  return (
    <AttendanceLayout activeTab={page.activeTab} setActiveTab={page.handleTabChange}>
      {page.activeTab === "mark" && (
        <AttendancePanel date={page.date} setDate={page.handleDateChange} />
      )}
      {page.activeTab === "history" && (
        <HistoryPanel
          students={activeStudents}
          studentHistory={studentHistory}
          selectedStudentId={page.selectedStudentId}
          setSelectedStudentId={page.setSelectedStudentId}
          fetchingHistory={fetchingHistory}
          selectedMonth={page.selectedMonth}
          setSelectedMonth={page.setSelectedMonth}
        />
      )}
      {page.activeTab === "calendar" && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          {studentsLoading || allHistoryLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
              <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-xs font-semibold text-slate-500">
                Syncing attendance data...
              </p>
            </div>
          ) : (
            <CalendarView
              records={allHistory.filter((r) =>
                activeStudents.some((s) => s.id === (r.student_id || r.studentId))
              )}
              students={activeStudents}
            />
          )}
        </div>
      )}
    </AttendanceLayout>
  );
};
