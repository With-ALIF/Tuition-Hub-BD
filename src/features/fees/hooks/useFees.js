import React, { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../../context/ToastContext";
import { fetchStudents, fetchFees, markFeeAsPaid, markFeeAsUnpaid, addPayment, deleteFee, updatePayment } from "../services/feeService";
import { downloadPDF } from "../utils/feeUtils";
import { notifyPayment } from "@/src/utils/telegramService";
export const useFees = () => {
    const { showToast } = useContext(ToastContext);
    const [fees, setFees] = useState([]);
    const [students, setStudents] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingFeeId, setEditingFeeId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeTab, setActiveTab] = useState("active");
    const [sortConfig, setSortConfig] = useState(null);
    const [newPayment, setNewPayment] = useState({
        student_id: "",
        amount: 0,
        payment_date: new Date().toISOString().split('T')[0],
        fee_month: new Date().toISOString().slice(0, 7),
        status: 'paid'
    });
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            const studentsData = await fetchStudents();
            setStudents(studentsData);
            const feesData = await fetchFees(studentsData);
            setFees(feesData);
            setLoading(false);
        }
        catch (err) {
            console.error("Error fetching data:", err);
            showToast("Failed to fetch data", "error");
            setFees([]);
            setStudents([]);
            setLoading(false);
        }
    };
    const handleMarkAsPaid = async (id) => {
        try {
            const fee = fees.find(f => f.id === id);
            await markFeeAsPaid(id);
            fetchData();
            showToast("Fee marked as paid!");
            if (fee) {
                try {
                    await notifyPayment({
                        studentName: fee.students?.name || "Student",
                        amount: fee.amount,
                        paymentDate: new Date().toISOString().split('T')[0],
                        feeMonth: fee.fee_month,
                        status: 'paid'
                    });
                }
                catch (msgErr) {
                    console.error("Error sending Telegram payment notification:", msgErr);
                }
            }
        }
        catch (err) {
            console.error("Error updating fee status:", err);
            showToast("Failed to update fee status", "error");
        }
    };
    const handleMarkAsUnpaid = async (id) => {
        try {
            await markFeeAsUnpaid(id);
            fetchData();
            showToast("Fee marked as unpaid and closed.");
        }
        catch (err) {
            console.error("Error updating fee status:", err);
            showToast("Failed to update fee status", "error");
        }
    };
    const handleDownloadPDF = () => {
        downloadPDF(filteredAndSortedFees);
    };
    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };
    const activeCount = React.useMemo(
        () => fees.filter(fee => fee.students?.status !== "finished").length,
        [fees]
    );
    const archivedCount = React.useMemo(
        () => fees.filter(fee => fee.students?.status === "finished").length,
        [fees]
    );
    const tabFees = React.useMemo(
        () => fees.filter(fee => activeTab === "archive"
            ? fee.students?.status === "finished"
            : fee.students?.status !== "finished"),
        [fees, activeTab]
    );
    const filteredAndSortedFees = React.useMemo(() => {
        let result = [...tabFees];
        if (searchTerm.trim() !== "") {
            const term = searchTerm.toLowerCase();
            result = result.filter(fee => {
                const studentName = fee.students?.name?.toLowerCase() || "";
                const feeMonth = fee.fee_month?.toLowerCase() || "";
                const status = fee.status?.toLowerCase() || "";
                const amount = fee.amount?.toString() || "";
                const paymentDate = new Date(fee.payment_date).toLocaleDateString().toLowerCase();
                const monthName = fee.fee_month ? new Date(fee.fee_month + '-01').toLocaleDateString(undefined, { month: 'long' }).toLowerCase() : "";
                return studentName.includes(term) ||
                    feeMonth.includes(term) ||
                    status.includes(term) ||
                    amount.includes(term) ||
                    paymentDate.includes(term) ||
                    monthName.includes(term);
            });
        }
        if (sortConfig !== null) {
            result.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];
                if (aValue < bValue) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return result;
    }, [tabFees, sortConfig, searchTerm]);
    const handleAddPayment = async (e) => {
        e.preventDefault();
        try {
            const student = students.find(s => s.id === newPayment.student_id);
            const payload = {
                ...newPayment
            };
            if (editingFeeId) {
                await updatePayment(editingFeeId, payload);
                showToast("Payment record updated!");
            }
            else {
                await addPayment(payload);
                showToast("Payment recorded successfully!");
                if (student) {
                    try {
                        await notifyPayment({
                            studentName: student.name,
                            amount: newPayment.amount,
                            paymentDate: newPayment.payment_date,
                            feeMonth: newPayment.fee_month,
                            status: newPayment.status
                        });
                    }
                    catch (msgErr) {
                        console.error("Error sending Telegram payment notification on creation:", msgErr);
                    }
                }
            }
            setIsModalOpen(false);
            setEditingFeeId(null);
            fetchData();
            setNewPayment({
                student_id: "",
                amount: 0,
                payment_date: new Date().toISOString().split('T')[0],
                fee_month: new Date().toISOString().slice(0, 7),
                status: 'paid'
            });
        }
        catch (err) {
            console.error("Error saving payment:", err);
            if (err?.code === '42P01' || err?.message?.includes('transactions') || err?.message?.includes('money_transactions')) {
                showToast("Error: Database 'money_transactions' table is missing or needs configuration.", "error");
            }
            else {
                showToast(err?.message || (editingFeeId ? "Failed to update payment" : "Failed to record payment"), "error");
            }
        }
    };
    const handleEditFee = (fee) => {
        setNewPayment({
            student_id: fee.student_id,
            amount: fee.amount,
            payment_date: fee.payment_date,
            fee_month: fee.fee_month || new Date().toISOString().slice(0, 7),
            status: fee.status
        });
        setEditingFeeId(fee.id);
        setIsModalOpen(true);
    };
    const handleDeleteFee = async (id) => {
        try {
            await deleteFee(id);
            fetchData();
            showToast("Payment record deleted!");
        }
        catch (err) {
            console.error("Error deleting fee:", err);
            if (err?.code === '42P01' || err?.message?.includes('transactions') || err?.message?.includes('money_transactions')) {
                showToast("Error: Database 'money_transactions' or 'transactions' table/trigger configuration issue.", "error");
            }
            else {
                showToast(err?.message || "Failed to delete record", "error");
            }
        }
    };
    return {
        fees: filteredAndSortedFees,
        activeTab,
        setActiveTab,
        activeCount,
        archivedCount,
        sortConfig,
        requestSort,
        searchTerm,
        setSearchTerm,
        students,
        isModalOpen,
        setIsModalOpen,
        loading,
        newPayment,
        setNewPayment,
        handleMarkAsPaid,
        handleMarkAsUnpaid,
        handleDownloadPDF,
        handleAddPayment,
        handleEditFee,
        handleDeleteFee,
        editingFeeId,
        refreshData: fetchData
    };
};
