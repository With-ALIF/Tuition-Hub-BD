import { useState, useEffect, useContext } from "react";
import { fetchStudentData, updateStudentSchedule } from "../services/studentService";
import { ToastContext } from "../../../context/ToastContext";

export const useStudentProfile = (id) => {
    const { showToast } = useContext(ToastContext);
    const [student, setStudent] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);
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

    return { student, attendance, fees, loading, updateSchedule };
};
