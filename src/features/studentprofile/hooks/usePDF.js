import jsPDF from "jspdf";
import { drawHeader, drawFooter } from "../utils/pdf/pdfHeader";
import { drawStudentInfo } from "../utils/pdf/pdfStudentInfo";
import { drawCourseTable } from "../utils/pdf/pdfCourseTable";
import { drawPaymentTable } from "../utils/pdf/pdfPaymentTable";
import { drawAttendanceTables } from "../utils/pdf/pdfAttendanceTables";
import { generateRunningMonthReport } from "../utils/pdf/pdfRunnerReport";

export const usePDF = () => {
  const downloadPDF = async (student, attendance, fees) => {
    const doc = new jsPDF();
    drawHeader(doc, "Student Progress Report");
    let yPos = await drawStudentInfo(doc, student, 44);
    yPos = drawCourseTable(doc, student, yPos);
    yPos = drawPaymentTable(doc, fees, yPos);
    drawAttendanceTables(doc, attendance, yPos, student.lectures_per_month || 12);
    drawFooter(doc);
    doc.save(`${student.name}_Report.pdf`);
  };

  const downloadAttendancePDF = async (student, attendance) => {
    const doc = new jsPDF();
    drawHeader(doc, "Attendance Report");
    const yPos = await drawStudentInfo(doc, student, 44);
    drawAttendanceTables(doc, attendance, yPos, student.lectures_per_month || 12);
    drawFooter(doc);
    doc.save(`${student.name}_Attendance_Report.pdf`);
  };

  const downloadRunningMonthReportPDF = async (student, attendance) => {
    await generateRunningMonthReport(student, attendance);
  };

  return { downloadPDF, downloadAttendancePDF, downloadRunningMonthReportPDF };
};

export default usePDF;
