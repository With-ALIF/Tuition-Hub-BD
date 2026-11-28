import { supabase } from "../../../lib/supabase";
export const fetchDailyAttendance = async (date, shift) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return {};
    let query = supabase
        .from("tution_attendance")
        .select("*")
        .eq("user_id", user.id);
    if (shift) {
        query = query.or(`and(date.eq.${date},shift.eq.${shift}),shift.eq.CaughtUp_${date}_${shift}`);
    }
    else {
        // If no shift provided, match all shifts for this date, and any caught up for this date
        query = query.or(`date.eq.${date},shift.like.CaughtUp_${date}_*`);
    }
    const { data, error } = await query;
    if (error)
        throw error;
    const records = {};
    data.forEach(record => {
        let key = shift ? record.student_id : `${record.student_id}_${record.shift}`;
        if (!shift && record.shift && record.shift.startsWith('CaughtUp_')) {
            key = `${record.student_id}_${record.shift}_${record.date}`;
        }
        records[key] = record.status;
    });
    return records;
};
export const saveAttendance = async (studentId, date, shift, status) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return;
    if (status === 'cleared') {
        const { error } = await supabase
            .from("tution_attendance")
            .delete()
            .eq("student_id", studentId)
            .eq("date", date)
            .eq("shift", shift)
            .eq("user_id", user.id);
        if (error)
            throw error;
    }
    else {
        // We don't force an ID so the DB can generate a UUID.
        // We use student_id, date, shift for identification in the DB (requires a unique constraint on these columns).
        // If the user hasn't added the constraint yet, this might create duplicates,
        // but it's better than crashing on invalid UUID.
        const { error } = await supabase
            .from("tution_attendance")
            .upsert({
            student_id: studentId,
            user_id: user.id,
            date,
            shift,
            status,
            created_at: new Date().toISOString()
        }, {
            onConflict: 'student_id,date,shift'
        });
        // Fallback if the unique constraint is missing
        if (error && error.code === '42703') { // column does not exist or similar error if onConflict is unsupported without index
            // try simple insert if they don't have the index yet
            const { error: insertError } = await supabase
                .from("tution_attendance")
                .insert({
                student_id: studentId,
                user_id: user.id,
                date,
                shift,
                status,
                created_at: new Date().toISOString()
            });
            if (insertError)
                throw insertError;
        }
        else if (error) {
            throw error;
        }
    }
};
export const markAsCaughtUp = async (studentIds, originalDate, caughtUpDate, shift) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return;
    const records = studentIds.map(studentId => ({
        student_id: studentId,
        user_id: user.id,
        date: caughtUpDate,
        shift: `CaughtUp_${originalDate}_${shift}`,
        status: 'caught_up',
        created_at: new Date().toISOString()
    }));
    const { error } = await supabase
        .from("tution_attendance")
        .upsert(records, { onConflict: 'student_id,date,shift' });
    if (error && error.code === '42703') {
        const { error: insertError } = await supabase.from("tution_attendance").insert(records);
        if (insertError)
            throw insertError;
    }
    else if (error) {
        throw error;
    }
};
export const addFee = async (studentId, amount, date, month) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return;
    const { error } = await supabase
        .from("fees")
        .insert({
        student_id: studentId,
        user_id: user.id,
        amount,
        payment_date: date,
        fee_month: month,
        status: 'due',
        created_at: new Date().toISOString()
    });
    if (error)
        throw error;
};
