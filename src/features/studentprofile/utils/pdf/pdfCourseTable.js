import autoTable from "jspdf-autotable";
import { drawSectionTitle } from "./pdfHeader";

export const drawCourseTable = (doc, student, yPos) => {
  drawSectionTitle(doc, "Course Details", yPos);
  autoTable(doc, {
    startY: yPos + 4,
    head: [["Monthly Fee", "Lectures / Month", "Lectures / Week", "Status"]],
    body: [
      [
        `BDT ${Number(student.monthly_fee || 0).toLocaleString()}`,
        `${student.lectures_per_month || 12} Lectures`,
        `${student.lectures_per_week || 3} Lectures`,
        student.status === "finished" ? "Finished" : "Active",
      ],
    ],
    theme: "grid",
    margin: { left: 14, right: 14 },
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: 255,
      fontSize: 9,
      fontStyle: "bold",
      cellPadding: 3.5,
    },
    bodyStyles: {
      fontSize: 9,
      textColor: [15, 23, 42],
      cellPadding: 3.5,
    },
  });
  return doc.lastAutoTable.finalY + 12;
};
