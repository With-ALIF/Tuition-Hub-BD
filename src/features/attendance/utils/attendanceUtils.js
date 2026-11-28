export const getAttendanceCount = (attendance, studentId, status) => {
    if (status === 'present') {
        return attendance.filter(a => a.student_id === studentId && (a.status === 'present' || a.status === 'caught_up')).length;
    }
    return attendance.filter(a => a.student_id === studentId && a.status === status).length;
};
export const hasFeeForMonth = (fees, studentId, month) => {
    return fees.some(f => f.student_id === studentId && f.fee_month === month);
};
export const isEligibleForFee = (count, lecturesPerMonth) => {
    return count > 0 && count % lecturesPerMonth === 0;
};
