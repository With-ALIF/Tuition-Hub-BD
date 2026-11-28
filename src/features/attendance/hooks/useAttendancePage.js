import { useState, useCallback } from "react";
import { format } from "date-fns";
export const useAttendancePage = () => {
    const [activeTab, setActiveTab] = useState('mark');
    const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
    const [reportMonth, setReportMonth] = useState(format(new Date(), "yyyy-MM"));
    const [selectedStudentId, setSelectedStudentId] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");
    const handleTabChange = useCallback((tab) => {
        setActiveTab(tab);
    }, []);
    const handleDateChange = useCallback((newDate) => {
        setDate(newDate);
    }, []);
    return {
        activeTab,
        handleTabChange,
        date,
        handleDateChange,
        reportMonth,
        setReportMonth,
        selectedStudentId,
        setSelectedStudentId,
        selectedMonth,
        setSelectedMonth,
    };
};
