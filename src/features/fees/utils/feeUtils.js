import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { drawHeader, drawFooter } from "../../studentprofile/utils/pdf/pdfHeader";

export const downloadPDF = (fees) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  drawHeader(doc, "Tuition Fee Report");

  const paidTotal = fees
    .filter((f) => f.status === "paid")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const dueTotal = fees
    .filter((f) => f.status === "due")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0);

  // 3-card summary strip
  const gap = 4;
  const cardWidth = (pageWidth - 28 - gap * 2) / 3;
  const cards = [
    { label: "TOTAL RECORDS", value: String(fees.length), color: [15, 23, 42] },
    { label: "TOTAL COLLECTED", value: `BDT ${paidTotal.toLocaleString()}`, color: [79, 70, 229] },
    { label: "TOTAL DUE", value: `BDT ${dueTotal.toLocaleString()}`, color: [217, 119, 6] },
  ];

  cards.forEach((card, idx) => {
    const x = 14 + idx * (cardWidth + gap);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.4);
    doc.roundedRect(x, 44, cardWidth, 18, 2.5, 2.5, "FD");

    doc.setFontSize(7.5);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(100, 116, 139);
    doc.text(card.label, x + 4, 50.5);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(card.color[0], card.color[1], card.color[2]);
    doc.text(card.value, x + 4, 58);
  });

  const rows =
    fees.length > 0
      ? fees.map((fee, idx) => [
          idx + 1,
          fee.students?.name || "Unknown",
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
      : [["-", "No fee records found", "-", "-", "-", "-"]];

  autoTable(doc, {
    startY: 69,
    head: [["SL", "Student", "Fee Month", "Amount", "Payment Date", "Status"]],
    body: rows,
    margin: { left: 14, right: 14 },
    theme: "striped",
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
      if (data.section === "body" && data.column.index === 5) {
        const val = String(data.cell.raw || "").toUpperCase();
        if (val === "PAID") data.cell.styles.textColor = [5, 150, 105];
        else if (val === "DUE") data.cell.styles.textColor = [217, 119, 6];
        else if (val === "UNPAID") data.cell.styles.textColor = [220, 38, 38];
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  drawFooter(doc);
  doc.save("tuition_fee_report.pdf");
};
