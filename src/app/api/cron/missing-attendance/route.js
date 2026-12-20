import { NextResponse } from "next/server";
import { getServiceSupabase } from "@/src/lib/supabase";
import {
    getBstDateInfo,
    findMissingTodayClasses,
    notifyMissingAttendance
} from "@/src/utils/telegramService";

export const dynamic = "force-dynamic";

export async function GET(request) {
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret) {
        const authHeader = request.headers.get("authorization");
        if (authHeader !== `Bearer ${cronSecret}`) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
    }

    try {
        const { searchParams } = new URL(request.url);
        const dateParam = searchParams.get("date");

        const now = new Date();
        let bstInfo = dateParam
            ? getBstDateInfo(new Date(`${dateParam}T12:00:00+06:00`))
            : getBstDateInfo(now);

        // If cron fires slightly after midnight BST due to scheduler jitter (00:00-00:29 BST),
        // evaluate the day that just ended at 11:59 PM BST.
        if (!dateParam && bstInfo.hours === 0 && bstInfo.minutes < 30) {
            bstInfo = getBstDateInfo(new Date(now.getTime() - 35 * 60 * 1000));
        }

        const { dateStr, dayName } = bstInfo;
        const supabase = getServiceSupabase();

        const { data: tutors, error: tutorError } = await supabase
            .from("user_telegram")
            .select("user_id, telegram_chat_id")
            .not("telegram_chat_id", "is", null);

        if (tutorError) {
            throw tutorError;
        }

        let notificationsSent = 0;
        const results = [];

        for (const tutor of tutors || []) {
            if (!tutor.telegram_chat_id) continue;

            const [{ data: students, error: studentsError }, { data: attendance, error: attError }] = await Promise.all([
                supabase
                    .from("tution_students")
                    .select("*")
                    .eq("user_id", tutor.user_id),
                supabase
                    .from("tution_attendance")
                    .select("*")
                    .eq("user_id", tutor.user_id)
                    .eq("date", dateStr)
            ]);

            if (studentsError) throw studentsError;
            if (attError) throw attError;

            const missingClasses = findMissingTodayClasses(
                students || [],
                attendance || [],
                dateStr,
                dayName
            );

            if (missingClasses.length > 0) {
                const sent = await notifyMissingAttendance({
                    chatId: tutor.telegram_chat_id.toString(),
                    date: dateStr,
                    missingClasses
                });
                if (sent) {
                    notificationsSent++;
                }
                results.push({
                    userId: tutor.user_id,
                    missingCount: missingClasses.length,
                    sent
                });
            }
        }

        return NextResponse.json({
            ok: true,
            date: dateStr,
            day: dayName,
            checkedUsers: (tutors || []).length,
            notificationsSent,
            results
        });
    } catch (error) {
        console.error("Missing attendance cron error:", error);
        return NextResponse.json(
            { ok: false, error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    return GET(request);
}
