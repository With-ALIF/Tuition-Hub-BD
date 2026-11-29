import autoTable from "jspdf-autotable";
import { drawSectionTitle } from "./pdfHeader";

export const drawPaymentTable = (doc, fees, yPos) => {
  let currentY = yPos;
  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  drawSectionTitle(doc, "Payment History", currentY);

  const paymentData =
    fees.length > 0
      ? fees.map((fee, idx) => [
          idx + 1,
          fee.fee_month
            ? new Date(fee.fee_month + "-01").toLocaleDateString("en-GB", {
                month: "short",
                year: "numeric",
              })
            : "N/A",
          `BDT ${Number(fee.amount || 0).toLocaleString()}`,
          fee.payment_date
            ? new Date(fee.payment_date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "N/A",
          String(fee.status || "due").toUpperCase(),
        ])
      : [["-", "No payment records found", "-", "-", "-"]];

  autoTable(doc, {
    startY: currentY + 4,
    head: [["SL", "Month", "Amount", "Payment Date", "Status"]],
    body: paymentData,
    theme: "striped",
    margin: { left: 14, right: 14 },
    headStyles: {
      fillColor: [79, 70, 229],
      textColor: 255,
      fontSize: 9,
      fontStyle: "bold",
      cellPadding: 3.5,
    },
    bodyStyles: {
      fontSize: 9,
      textColor: [30, 41, 59],
      cellPadding: 3,
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    didParseCell: (data) => {
      if (data.section === "body" && data.column.index === 4) {
        const val = String(data.cell.raw || "").toUpperCase();
        if (val === "PAID") data.cell.styles.textColor = [5, 150, 105];
        else if (val === "DUE") data.cell.styles.textColor = [217, 119, 6];
        else if (val === "UNPAID") data.cell.styles.textColor = [220, 38, 38];
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  return doc.lastAutoTable.finalY + 12;
};
