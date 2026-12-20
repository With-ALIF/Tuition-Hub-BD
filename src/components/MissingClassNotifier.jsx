"use client";
import { useEffect } from "react";
import { supabase } from "../lib/supabase";
import {
    getBstDateInfo,
    findMissingTodayClasses,
    notifyMissingAttendance
} from "../utils/telegramService";

export default function MissingClassNotifier() {
    useEffect(() => {
        let timerId = null;
        let cancelled = false;

        const checkDateAndNotify = async (user, targetDateStr, targetDayName) => {
            const storageKey = `missing_attendance_notified_${user.id}_${targetDateStr}`;
            if (typeof window !== "undefined" && localStorage.getItem(storageKey)) {
                return;
            }

            try {
                const [{ data: students, error: studentsError }, { data: attendance, error: attError }] = await Promise.all([
                    supabase
                        .from("tution_students")
                        .select("*")
                        .eq("user_id", user.id),
                    supabase
                        .from("tution_attendance")
                        .select("*")
                        .eq("user_id", user.id)
                        .eq("date", targetDateStr)
                ]);

                if (studentsError || attError) return;

                const missingClasses = findMissingTodayClasses(
                    students || [],
                    attendance || [],
                    targetDateStr,
                    targetDayName
                );

                if (missingClasses.length > 0) {
                    const sent = await notifyMissingAttendance({
                        date: targetDateStr,
                        missingClasses
                    });
                    if (sent && typeof window !== "undefined") {
                        localStorage.setItem(storageKey, "1");
                    }
                } else if (typeof window !== "undefined") {
                    localStorage.setItem(storageKey, "1");
                }
            } catch (err) {
                console.error("Client missing class check failed:", err);
            }
        };

        const checkAndNotify = async () => {
            if (cancelled) return;
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { dateStr, dayName, hours, minutes } = getBstDateInfo();
            if (hours < 23 || (hours === 23 && minutes < 59)) {
                return;
            }

            await checkDateAndNotify(user, dateStr, dayName);
        };

        const checkYesterdayIfMissed = async () => {
            if (cancelled) return;
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const yesterdayInfo = getBstDateInfo(new Date(Date.now() - 24 * 60 * 60 * 1000));
            await checkDateAndNotify(user, yesterdayInfo.dateStr, yesterdayInfo.dayName);
        };

        const scheduleNextCheck = () => {
            checkYesterdayIfMissed();
            const { bst, hours, minutes } = getBstDateInfo();
            if (hours === 23 && minutes >= 59) {
                checkAndNotify();
                return;
            }

            const msPassedToday =
                ((bst.getHours() * 60 + bst.getMinutes()) * 60 + bst.getSeconds()) * 1000 +
                bst.getMilliseconds();
            const targetMsToday = (23 * 60 + 59) * 60 * 1000;
            const delayMs = Math.max(1000, targetMsToday - msPassedToday + 500);

            timerId = setTimeout(() => {
                checkAndNotify();
            }, delayMs);
        };

        scheduleNextCheck();

        return () => {
            cancelled = true;
            if (timerId) clearTimeout(timerId);
        };
    }, []);

    return null;
}
