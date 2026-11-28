import { supabase } from "../../../lib/supabase";
export const studentService = {
    async fetchStudents() {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user)
            return [];
        const { data, error } = await supabase
            .from("tution_students")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: true })
            .order("id", { ascending: true });
        if (error)
            throw error;
        if (!data)
            return [];
        return data.map(s => ({
            ...s,
            monthly_fee: s.monthly_fee || 0,
            join_date: s.join_date || s.created_at || "",
            telegram_chat_id: s.telegram_chat_id || "",
            end_date: s.end_date || "",
            photo: s.photo || "",
            status: s.status || "active",
            class_days: s.class_days || [],
            class_time: s.class_time || "",
            lectures_per_month: s.lectures_per_month || 0,
            lectures_per_week: s.lectures_per_week || 0
        }));
    },
    async addStudent(student) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user)
            throw new Error("User not authenticated. Please login again.");
        const cleanDate = (dateStr) => (!dateStr || dateStr.trim() === "") ? null : dateStr;
        const { data, error } = await supabase
            .from("tution_students")
            .insert({
            name: student.name,
            class: student.class,
            phone: student.phone,
            monthly_fee: student.monthly_fee,
            join_date: cleanDate(student.join_date),
            address: student.address,
            subject: student.subject,
            photo: student.photo,
            status: student.status,
            end_date: cleanDate(student.end_date),
            telegram_chat_id: student.telegram_chat_id,
            class_days: student.class_days || [],
            class_time: student.class_time || "",
            lectures_per_month: student.lectures_per_month || 0,
            lectures_per_week: student.lectures_per_week || 0,
            user_id: user.id
        })
            .select()
            .single();
        if (error)
            throw error;
        return data.id;
    },
    async updateStudent(student) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user)
            throw new Error("User not authenticated");
        const cleanDate = (dateStr) => (!dateStr || dateStr.trim() === "") ? null : dateStr;
        const { error } = await supabase
            .from("tution_students")
            .update({
            name: student.name,
            class: student.class,
            phone: student.phone,
            monthly_fee: student.monthly_fee,
            join_date: cleanDate(student.join_date),
            address: student.address,
            subject: student.subject,
            photo: student.photo,
            status: student.status,
            end_date: cleanDate(student.end_date),
            telegram_chat_id: student.telegram_chat_id,
            class_days: student.class_days || [],
            class_time: student.class_time || "",
            lectures_per_month: student.lectures_per_month || 0,
            lectures_per_week: student.lectures_per_week || 0
        })
            .eq("id", student.id)
            .eq("user_id", user.id);
        if (error)
            throw error;
    },
    async deleteStudent(id) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user)
            throw new Error("User not authenticated");
        const { error } = await supabase
            .from("tution_students")
            .delete()
            .eq("id", id)
            .eq("user_id", user.id);
        if (error)
            throw error;
    }
};
