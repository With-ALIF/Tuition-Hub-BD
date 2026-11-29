import autoTable from "jspdf-autotable";
import { drawSectionTitle } from "./pdfHeader";

export const drawAttendanceTables = (doc, attendance, yPos, lecturesPerMonth = 12) => {
  const presentsOnly = attendance.filter(
    (a) => a.status === "present" || a.status === "caught_up"
  );
  const totalPresent = presentsOnly.length;
  const completedCycles = Math.floor(totalPresent / lecturesPerMonth);
  const currentCycleCount = totalPresent % lecturesPerMonth;

  let currentY = yPos;
  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  drawSectionTitle(doc, "Attendance Summary", currentY);
  autoTable(doc, {
    startY: currentY + 4,
    head: [["Total Lectures Attended", "Current Cycle", "Completed Cycles"]],
    body: [
      [
        `${totalPresent} Lectures`,
        `#${completedCycles + 1} (${currentCycleCount}/${lecturesPerMonth})`,
        `${completedCycles}`,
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

  currentY = doc.lastAutoTable.finalY + 12;
  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  drawSectionTitle(doc, "Attendance Records", currentY);
  const attendanceData =
    presentsOnly.length > 0
      ? presentsOnly.map((a, index) => {
          const dateObj = new Date(a.date);
          const dayName = dateObj.toLocaleDateString("en-GB", { weekday: "long" });
          let shiftDisplay = a.shift || "Morning";
          if (a.status === "caught_up" && a.shift?.startsWith("CaughtUp_")) {
            const parts = a.shift.split("_");
            const missedDate = parts[1];
            const actualShift = parts[2] || "Morning";
            shiftDisplay = `Makeup for ${missedDate} (${
              actualShift === "Evening" ? "Afternoon" : actualShift
            })`;
          } else {
            shiftDisplay = shiftDisplay === "Evening" ? "Afternoon" : shiftDisplay;
          }
          return [
            index + 1,
            dateObj.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
            dayName,
            shiftDisplay,
          ];
        })
      : [["-", "No attendance records found", "-", "-"]];

  autoTable(doc, {
    startY: currentY + 4,
    head: [["SL", "Date", "Day of Week", "Session / Shift"]],
    body: attendanceData,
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
  });

  return doc.lastAutoTable.finalY + 12;
};
