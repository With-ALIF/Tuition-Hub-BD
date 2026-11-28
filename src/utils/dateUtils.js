export const getNextPaymentDate = (joinDateString) => {
    const joinDate = new Date(joinDateString);
    const now = new Date();
    let nextDate = new Date(now.getFullYear(), now.getMonth(), joinDate.getDate());
    if (now.getDate() > joinDate.getDate()) {
        nextDate.setMonth(nextDate.getMonth() + 1);
    }
    if (nextDate.getDay() === 5) {
        nextDate.setDate(nextDate.getDate() + 1);
    }
    return nextDate;
};
