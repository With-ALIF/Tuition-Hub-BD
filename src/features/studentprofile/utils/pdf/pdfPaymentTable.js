import autoTable from "jspdf-autotable";
export const drawPaymentTable = (doc, fees, yPos) => {
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("Payment History", 14, yPos);
    const paymentData = fees.map(fee => [
        fee.fee_month,
        `BDT ${fee.amount}`,
        new Date(fee.payment_date).toLocaleDateString(),
        fee.status.toUpperCase()
    ]);
    autoTable(doc, {
        startY: yPos + 5,
        head: [['Month', 'Amount', 'Date', 'Status']],
        body: paymentData,
        theme: 'striped',
        headStyles: { fillColor: [79, 70, 229] },
    });
    return doc.lastAutoTable.finalY + 15;
};
