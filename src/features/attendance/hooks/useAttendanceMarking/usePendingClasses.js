import { useState, useCallback } from "react";
import { supabase } from "../../../../lib/supabase";
import { getPastDatesList, getGmt6Basis } from "./timezoneHelpers";
export const usePendingClasses = () => {
    const [pendingClasses, setPendingClasses] = useState([]);
    const [caughtUpClasses, setCaughtUpClasses] = useState([]);
    const [loadingPending, setLoadingPending] = useState(false);
    const fetchPendingClasses = useCallback(async (studentsList, routinesList) => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user || studentsList.length === 0 || routinesList.length === 0)
            return;
        setLoadingPending(true);
        try {
            const pastDatesList = getPastDatesList();
            const base = getGmt6Basis();
            const todayDateStr = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(base.getDate()).padStart(2, '0')}`;
            const allDateStrings = Array.from(new Set([...pastDatesList.map(item => item.date), todayDateStr]));
            let attendanceRecords = [];
            let vacationRecords = [];
            const [attRes, vacRes] = await Promise.all([
                allDateStrings.length > 0
                    ? supabase
                        .from("tution_attendance")
                        .select("*")
                        .eq("user_id", user.id)
                        .in("date", allDateStrings)
                    : Promise.resolve({ data: [], error: null }),
                supabase
                    .from("student_vacations")
                    .select("student_id, start_date, end_date")
                    .eq("user_id", user.id)
            ]);
            if (attRes.error)
                throw attRes.error;
            attendanceRecords = attRes.data || [];
            if (!vacRes.error) {
                vacationRecords = vacRes.data || [];
            }
            const sortedPastDatesList = [...pastDatesList].sort((a, b) => a.date.localeCompare(b.date));
            const pending = [];
            const caughtUp = [];
            for (const r of routinesList) {
                const student = r.student_id ? studentsList.find(s => s.id === r.student_id && s.status !== 'finished' && s.status !== 'vacation') : null;
                const batchStudents = r.student_id
                    ? (student ? [student] : [])
                    : studentsList.filter(s => (s.class === r.className || s.name === r.className) && s.status !== 'finished' && s.status !== 'vacation');
                if (batchStudents.length === 0)
                    continue;
                const studentIds = batchStudents.map(s => s.id);
                const actualAttendances = [];
                const seenActual = new Set();
                for (const rec of attendanceRecords) {
                    if (studentIds.includes(rec.student_id)) {
                        const key = rec.date;
                        if (!seenActual.has(key)) {
                            seenActual.add(key);
                            actualAttendances.push({ date: rec.date });
                        }
                    }
                }
                const isDateInVacation = (s, checkDate) => {
                    return vacationRecords.some((v) =>
                        v.student_id === s.id &&
                        checkDate >= v.start_date &&
                        (!v.end_date || checkDate < v.end_date)
                    );
                };

                const scheduledSlots = [];
                for (const item of sortedPastDatesList) {
                    if (r.day === item.dayName) {
                        const joinedStudents = batchStudents.filter(s => {
                            if (isDateInVacation(s, item.date))
                                return false;
                            const joinDateOnly = s.join_date ? s.join_date.split('T')[0] : "";
                            if (!joinDateOnly)
                                return true;
                            return joinDateOnly <= item.date;
                        });
                        if (joinedStudents.length > 0) {
                            scheduledSlots.push({
                                date: item.date,
                                routine: r
                            });
                        }
                    }
                }
                const consumedActualKeys = new Set();
                const unmatchedSlots = [];
                for (const slot of scheduledSlots) {
                    const exactKey = slot.date;
                    if (seenActual.has(exactKey)) {
                        consumedActualKeys.add(exactKey);
                    }
                    else {
                        unmatchedSlots.push(slot);
                    }
                }
                let unusedActuals = actualAttendances.filter(a => !consumedActualKeys.has(a.date));
                unusedActuals.sort((a, b) => a.date.localeCompare(b.date));
                for (const slot of unmatchedSlots) {
                    const matchIdx = unusedActuals.findIndex(a => a.date >= slot.date);
                    if (matchIdx !== -1) {
                        caughtUp.push({
                            className: `${slot.routine.className}${student ? ` (${student.name})` : ''}`,
                            originalDate: slot.date,
                            coveredDate: unusedActuals[matchIdx].date
                        });
                        unusedActuals.splice(matchIdx, 1);
                    }
                    else {
                        pending.push({
                            className: `${slot.routine.className}${student ? ` (${student.name})` : ''}`,
                            day: slot.routine.day,
                            date: slot.date,
                            subject: slot.routine.subject
                        });
                    }
                }
            }
            setPendingClasses(pending);
            setCaughtUpClasses(caughtUp);
        }
        catch (err) {
            console.error("Error fetching pending classes:", err);
        }
        finally {
            setLoadingPending(false);
        }
    }, []);
    return { pendingClasses, caughtUpClasses, loadingPending, fetchPendingClasses, setPendingClasses };
};
