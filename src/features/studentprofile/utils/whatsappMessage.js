export const formatWhatsAppPhone = (phone) => {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `880${digits.slice(1)}`;
  if (digits.startsWith("880")) return digits;
  return digits;
};

export const buildStudentAttendanceWhatsAppUrl = (student, stats) => {
  const phone = formatWhatsAppPhone(student?.phone);
  if (!phone || !stats) return null;

  const lines = [
    `*Attendance Update — ${student.name}*`,
    "",
    `Class: ${student.class || "N/A"}${student.subject ? ` (${student.subject})` : ""}`,
    `Total Classes Attended: ${stats.totalPresent}`,
    `Current Cycle: #${stats.monthsCompleted + 1} (${stats.currentCycleAttendance} of ${stats.lecturesPerMonth} lectures)`,
    `Completed Cycles: ${stats.monthsCompleted}`,
    "",
    "Thank you!",
  ];

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
};

export const buildStudentPaymentWhatsAppUrl = (student, fees = []) => {
  const phone = formatWhatsAppPhone(student?.phone);
  if (!phone) return null;

  const dueFees = fees.filter((f) => f.status === "due");
  const paidFees = fees.filter((f) => f.status === "paid");

  let paymentLine = "No pending dues";
  let extraLine = "";

  if (dueFees.length > 0) {
    const dueTotal = dueFees.reduce((sum, f) => sum + Number(f.amount || 0), 0);
    paymentLine = `Due ৳${dueTotal.toLocaleString()} (${dueFees.length} ${dueFees.length === 1 ? "record" : "records"})`;
  } else if (paidFees.length > 0) {
    const latest = paidFees[0];
    paymentLine = `Confirmed (Paid ৳${Number(latest.amount || 0).toLocaleString()})`;
    if (latest.fee_month) {
      extraLine = `Fee Month: ${latest.fee_month}`;
    }
  }

  const lines = [
    `*Payment Update — ${student.name}*`,
    "",
    `Class: ${student.class || "N/A"}${student.subject ? ` (${student.subject})` : ""}`,
    `Monthly Fee: ৳${Number(student.monthly_fee || 0).toLocaleString()}`,
    `Payment Status: ${paymentLine}`,
    ...(extraLine ? [extraLine] : []),
    "",
    "Thank you!",
  ];

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
};
