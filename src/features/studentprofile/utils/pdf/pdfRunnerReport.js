import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { drawHeader, drawSectionTitle, drawFooter } from "./pdfHeader";
import { drawStudentInfo } from "./pdfStudentInfo";

export const generateRunningMonthReport = async (student, attendance) => {
  const doc = new jsPDF();
  drawHeader(doc, "Active Cycle Progress Report");

  let yPos = await drawStudentInfo(doc, student, 44);

  const presents = [...attendance]
    .filter((a) => a.status === "present" || a.status === "caught_up")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const totalPresent = presents.length;
  const lecturesPerMonth = student.lectures_per_month || 12;
  const monthsCompleted = Math.floor(totalPresent / lecturesPerMonth);
  const currentCycleAttendanceCount = totalPresent % lecturesPerMonth;
  const lecturesRemaining = lecturesPerMonth - currentCycleAttendanceCount;

  const currentCycleStartIdx = monthsCompleted * lecturesPerMonth;
  const currentCycleRecords =
    totalPresent > 0 && currentCycleStartIdx < presents.length
      ? presents.slice(currentCycleStartIdx)
      : [];

  drawSectionTitle(doc, "Current Active Cycle Summary", yPos);
  autoTable(doc, {
    startY: yPos + 4,
    head: [["Active Cycle", "Completed Lectures", "Remaining Lectures", "Cycle Status"]],
    body: [
      [
        `Cycle #${monthsCompleted + 1}`,
        `${currentCycleAttendanceCount} / ${lecturesPerMonth} Lectures`,
        `${lecturesRemaining} Lectures`,
        currentCycleAttendanceCount >= lecturesPerMonth ? "Completed" : "In Progress",
      ],
    ],
    theme: "grid",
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
      textColor: [15, 23, 42],
      cellPadding: 3.5,
    },
  });

  yPos = doc.lastAutoTable.finalY + 12;
  drawSectionTitle(doc, "Active Cycle Attendance Log", yPos);

  const logRows =
    currentCycleRecords.length > 0
      ? currentCycleRecords.map((r, i) => {
          const dateObj = new Date(r.date);
          const dayName = dateObj.toLocaleDateString("en-GB", { weekday: "long" });
          let shiftDisplay = r.shift || "Morning";
          if (r.status === "caught_up" && r.shift?.startsWith("CaughtUp_")) {
            const parts = r.shift.split("_");
            const missedDate = parts[1];
            const actualShift = parts[2] || "Morning";
            shiftDisplay = `Makeup for ${missedDate} (${
              actualShift === "Evening" ? "Afternoon" : actualShift
            })`;
          } else {
            shiftDisplay = shiftDisplay === "Evening" ? "Afternoon" : shiftDisplay;
          }
          return [
            i + 1,
            dateObj.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
            dayName,
            shiftDisplay,
          ];
        })
      : [["-", "No attendance recorded in this cycle yet", "-", "-"]];

  autoTable(doc, {
    startY: yPos + 4,
    head: [["SL", "Date", "Day of Week", "Session / Shift"]],
    body: logRows,
    theme: "striped",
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
      textColor: [30, 41, 59],
      cellPadding: 3,
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
  });

  drawFooter(doc);
  doc.save(`${student.name}_Running_Month_Report.pdf`);
};
