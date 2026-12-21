import { useState, useEffect, useContext } from "react";
import { fetchStudentData, updateStudentSchedule, updateStudentVacation } from "../services/studentService";
import { ToastContext } from "../../../context/ToastContext";
import { getBstDateInfo, notifyStudentVacation } from "../../../utils/telegramService";

export const useStudentProfile = (id) => {
    const { showToast } = useContext(ToastContext);
    const [student, setStudent] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [togglingVacation, setTogglingVacation] = useState(false);
    useEffect(() => {
        if (!id)
            return;
        fetchStudentData(id).then((data) => {
            if (data) {
                setStudent(data.student);
                setAttendance(data.attendance);
                setFees(data.fees);
            }
            setLoading(false);
        });
    }, [id]);

    const updateSchedule = async (classDays, classTime) => {
        if (!student)
            return false;
        try {
            const updated = await updateStudentSchedule(student.id, classDays, classTime);
            setStudent(updated);
            showToast("Class schedule updated!");
            return true;
        }
        catch (err) {
            console.error("Failed to update schedule:", err);
            showToast("Failed to update class schedule", "error");
            return false;
        }
    };

    const toggleVacation = async () => {
        if (!student || togglingVacation)
            return false;
        const nextVacation = student.status !== "vacation";
        setTogglingVacation(true);
        try {
            const { dateStr: todayBst } = getBstDateInfo();
            const updated = await updateStudentVacation(student.id, nextVacation, {
                dateStr: todayBst
            });
            setStudent(updated);

            try {
                await notifyStudentVacation({
                    studentId: updated.id,
                    studentName: updated.name,
                    studentTelegramChatId: updated.telegram_chat_id,
                    isOnVacation: nextVacation
                });
            } catch (notifyErr) {
                console.error("Failed to send vacation Telegram notification:", notifyErr);
            }

            showToast(
                nextVacation
                    ? "Vacation mode ON! Telegram notification sent."
                    : "Vacation ended! Classes resumed."
            );
            return true;
        }
        catch (err) {
            console.error("Failed to update vacation status:", err);
            showToast("Failed to update vacation status", "error");
            return false;
        }
        finally {
            setTogglingVacation(false);
        }
    };

    return { student, attendance, fees, loading, updateSchedule, toggleVacation, togglingVacation };
};
