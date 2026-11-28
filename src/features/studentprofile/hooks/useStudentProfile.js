import { useState, useEffect } from "react";
import { fetchStudentData } from "../services/studentService";
export const useStudentProfile = (id) => {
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
    return { student, attendance, fees, loading };
};
