import { dispatchNotification, sendTelegramMessage } from "./dispatcher";
import { getTutorSettings } from "./settings";
import { buildRoutinesFromStudents } from "../studentRoutines";
import { toStudentSlug } from "../../lib/utils";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tuition.mnr.bd").replace(/\/+$/, "");

const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const getBstDateInfo = (now = new Date()) => {
    const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
    const bst = new Date(utcMs + (3600000 * 6));
    const year = bst.getFullYear();
    const month = String(bst.getMonth() + 1).padStart(2, "0");
    const day = String(bst.getDate()).padStart(2, "0");
    return {
        bst,
        dateStr: `${year}-${month}-${day}`,
        dayName: DAYS_OF_WEEK[bst.getDay()],
        hours: bst.getHours(),
        minutes: bst.getMinutes()
    };
};

export const findMissingTodayClasses = (studentsList = [], attendanceRecords = [], dateStr, dayName) => {
    const activeStudents = studentsList.filter(s => s && s.status !== "finished" && s.status !== "vacation");
    const routines = buildRoutinesFromStudents(activeStudents);
    const todayRoutines = routines
        .filter(r => r.day.toLowerCase() === String(dayName || "").toLowerCase())
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

    const missing = [];
    for (const r of todayRoutines) {
        const student = r.student_id
            ? activeStudents.find(s => s.id === r.student_id)
            : null;
        const batchStudents = r.student_id
            ? (student ? [student] : [])
            : activeStudents.filter(s => s.class === r.className || s.name === r.className);

        const joinedStudents = batchStudents.filter(s => {
            const joinDateOnly = s.join_date ? String(s.join_date).split("T")[0] : "";
            return !joinDateOnly || joinDateOnly <= dateStr;
        });

        if (joinedStudents.length === 0) continue;

        const hasAttendance = joinedStudents.some(s =>
            attendanceRecords.some(rec =>
                rec.student_id === s.id &&
                rec.date === dateStr &&
                (!r.startTime || !rec.shift || rec.shift === r.startTime || String(rec.shift).startsWith("CaughtUp_"))
            )
        );

        if (!hasAttendance) {
            missing.push({
                studentId: student?.id || joinedStudents[0].id,
                studentName: student?.name || joinedStudents.map(s => s.name).join(", "),
                className: r.className,
                subject: r.subject || "Class",
                startTime: r.startTime
            });
        }
    }
    return missing;
};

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
    const studentPath = toStudentSlug(studentName) || (studentId ? encodeURIComponent(studentId) : "");
    const profileUrl = studentPath
        ? `${SITE_URL}/students/${studentPath}`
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

export const notifyMissingAttendance = async ({ chatId, date, missingClasses = [] }) => {
    if (!Array.isArray(missingClasses) || missingClasses.length === 0)
        return false;

    let targetChatId = chatId ? String(chatId).trim() : "";
    if (!targetChatId) {
        const tutorSettings = await getTutorSettings();
        targetChatId = tutorSettings?.telegram_chat_id?.trim() || "";
    }
    if (!targetChatId)
        return false;

    let formattedDate = date;
    try {
        const d = new Date(`${date}T00:00:00`);
        if (!isNaN(d.getTime())) {
            formattedDate = d.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });
        }
    }
    catch (e) { }

    let msg = `⚠️ <b>Missing Class? Attendance Not Taken</b>\n\n`;
    msg += `<b>Date:</b> ${escapeHtml(formattedDate)} (11:59 PM BST)\n`;
    msg += `<b>Unmarked Classes (${missingClasses.length}):</b>\n\n`;

    missingClasses.forEach((cls, idx) => {
        const name = escapeHtml(cls.studentName || cls.className || "Student");
        const subject = escapeHtml(cls.subject || "Class");
        const time = cls.startTime ? ` at ${escapeHtml(cls.startTime)}` : "";
        msg += `${idx + 1}. <b>${name}</b> — ${subject}${time}\n`;
    });

    msg += `\nIt is 11:59 PM BST and attendance has not been taken for the scheduled class(es) above. Is this a missing class, or did you forget to mark attendance?`;

    const options = {
        replyMarkup: {
            inline_keyboard: [
                [{ text: "Mark Attendance Now", url: `${SITE_URL}/attendance` }]
            ]
        }
    };

    return await sendTelegramMessage(targetChatId, msg, options);
};

export const notifyStudentVacation = async ({ studentId, studentName, studentTelegramChatId, isOnVacation }) => {
    const safeName = escapeHtml(studentName);
    const studentPath = toStudentSlug(studentName) || (studentId ? encodeURIComponent(studentId) : "");
    const profileUrl = studentPath
        ? `${SITE_URL}/students/${studentPath}`
        : `${SITE_URL}/students`;

    let msg = isOnVacation
        ? `🌴 <b>Vacation Mode Activated</b>\n\n` +
          `<b>Enjoy Your Vacation, ${safeName}!</b> 🌴\n\n` +
          `<b>Student:</b> ${safeName}\n` +
          `<b>Vacation Status:</b> On Vacation\n\n` +
          `Attendance tracking and class absence notifications have been temporarily paused. They will automatically resume once Vacation Mode is deactivated.`
        : `📚 <b>Vacation Mode Deactivated</b>\n\n` +
          `<b>Welcome Back, ${safeName}!</b>\n\n` +
          `<b>Student:</b> ${safeName}\n` +
          `<b>Vacation Status:</b> Active\n\n` +
          `Attendance tracking and class absence notifications have automatically resumed.`;

    const options = {
        replyMarkup: {
            inline_keyboard: [
                [{ text: "View Student Profile", url: profileUrl }]
            ]
        }
    };

    await dispatchNotification(studentTelegramChatId, msg, options);
};
