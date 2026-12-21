"use client";
import React from "react";
import { useParams } from "next/navigation";
import { useStudentProfile } from "@/src/features/studentprofile/hooks/useStudentProfile";
import { usePDF } from "@/src/features/studentprofile/hooks/usePDF";
import { calculateStats } from "./utils/calculateStats";
import { ProfileHeader } from "./components/ProfileHeader";
import { ProfileCard } from "./components/ProfileCard";
import { ProfileRoutine } from "./components/ProfileRoutine";
import { AttendanceProgress } from "./components/AttendanceProgress";
import { AttendanceList } from "./components/AttendanceList";
import { PaymentList } from "./components/PaymentList";
import { buildRoutinesFromStudents } from "../../utils/studentRoutines";
export default function StudentProfile() {
    const params = useParams();
    const id = typeof params?.id === "string" ? params.id : params?.id?.[0];
    const { student, attendance, fees, loading, updateSchedule, toggleVacation, togglingVacation } = useStudentProfile(id);
    const { downloadPDF, downloadAttendancePDF, downloadRunningMonthReportPDF } = usePDF();
    const routines = React.useMemo(() => (student ? buildRoutinesFromStudents([student]) : []), [student]);
    if (loading)
        return <div className="p-8 text-center text-slate-500">Loading profile...</div>;
    if (!student)
        return <div className="p-8 text-center text-red-500">Student not found.</div>;
    const presentsOnly = attendance.filter(a => a.status === 'present' || a.status === 'caught_up');
    const stats = calculateStats(presentsOnly, student);
    return (<div className="space-y-4">
      <ProfileHeader student={student} stats={stats} fees={fees} onDownloadFull={() => downloadPDF(student, presentsOnly, fees)} onToggleVacation={toggleVacation} togglingVacation={togglingVacation}/>
      <div className="space-y-4">
        <ProfileCard student={student}/>
        
        <ProfileRoutine routines={routines} student={student} studentClass={student.class} onUpdateSchedule={updateSchedule}/>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          <AttendanceProgress {...stats} onDownload={() => downloadAttendancePDF(student, presentsOnly)} onDownloadRunning={() => downloadRunningMonthReportPDF(student, presentsOnly, routines)}/>
          <PaymentList fees={fees}/>
        </div>

        <AttendanceList attendance={presentsOnly} onDownload={() => downloadAttendancePDF(student, presentsOnly)}/>
      </div>
    </div>);
}
