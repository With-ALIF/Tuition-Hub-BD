import { dispatchNotification } from "./dispatcher";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tuition.mnr.bd").replace(/\/+$/, "");

const escapeHtml = (value) =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

export const notifyAttendance = async (params) => {
    const { studentId, studentName, studentTelegramChatId, status, date, shift, currentLectureCount, lecturesPerMonth } = params;
    const statusConfig = status === "caught_up"
        ? {
            label: "Caught Up",
            footer: "The student's catch-up attendance has been recorded."
        }
        : status === "present"
            ? {
                label: "Present",
                footer: "The student's attendance has been recorded as present."
            }
            : {
                label: "Absent",
                footer: "The student was marked absent for this session."
            };

    let formattedDate = date;
    try {
        const d = new Date(date);
        if (!isNaN(d.getTime())) {
            formattedDate = d.toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        }
    }
    catch (e) { }

    const currentInCycle = ((currentLectureCount - 1) % lecturesPerMonth) + 1;
    const cycleNumber = Math.ceil(currentLectureCount / lecturesPerMonth) || 1;
    const cleanShift = (shift || "").trim();
    const sessionName = cleanShift
        ? (cleanShift.charAt(0).toUpperCase() + cleanShift.slice(1)) + (cleanShift.toLowerCase().includes('shift') ? "" : " Shift")
        : "";

    const safeName = escapeHtml(studentName);
    const safeSession = escapeHtml(sessionName);
    const profileUrl = studentId
        ? `${SITE_URL}/students/${encodeURIComponent(studentId)}`
        : `${SITE_URL}/students`;

    let msg = `<b>Attendance Update</b>\n\n`;
    msg += `<b>Student:</b> ${safeName}\n`;
    msg += `<b>Status:</b> ${statusConfig.label}\n`;
    msg += `<b>Date:</b> ${escapeHtml(formattedDate)}\n`;
    if (safeSession) {
        msg += `<b>Session:</b> ${safeSession}\n`;
    }
    msg += `<b>Lecture:</b> ${currentInCycle} of ${lecturesPerMonth}\n`;
    msg += `<b>Cycle:</b> #${cycleNumber}\n\n`;
    msg += `${statusConfig.footer}`;

    const options = {
        replyMarkup: {
            inline_keyboard: [
                [{ text: "View Student Profile", url: profileUrl }]
            ]
        }
    };

    await dispatchNotification(studentTelegramChatId, msg, options);

    if ((status === "present" || status === "caught_up") && currentInCycle === 1) {
        let cycleMsg = `<b>New Attendance Cycle Started</b>\n\n`;
        cycleMsg += `<b>Student:</b> ${safeName}\n`;
        cycleMsg += `<b>Lecture:</b> 1 of ${lecturesPerMonth}\n`;
        cycleMsg += `<b>Cycle:</b> #${cycleNumber} (Active)\n\n`;
        cycleMsg += `A new class cycle has started and its fee record was created automatically.`;
        await dispatchNotification(studentTelegramChatId, cycleMsg, options);
    }
};
