import { supabase } from "../../../lib/supabase";
import { toStudentSlug } from "../../../lib/utils";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const fetchStudentData = async (idOrSlug) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!idOrSlug || !user) throw new Error("User not authenticated");

  let student = null;

  if (UUID_REGEX.test(idOrSlug)) {
    const { data, error } = await supabase
      .from("tution_students")
      .select("*")
      .eq("id", idOrSlug)
      .eq("user_id", user.id)
      .maybeSingle();
    if (!error && data) student = data;
  } else {
    const normalizedSlug = encodeURIComponent(decodeURIComponent(idOrSlug).trim().toLowerCase());
    const { data: allStudents, error } = await supabase
      .from("tution_students")
      .select("*")
      .eq("user_id", user.id);

    if (!error && allStudents) {
      student =
        allStudents.find((s) => toStudentSlug(s.name) === normalizedSlug) ||
        allStudents.find(
          (s) =>
            String(s.name || "")
              .trim()
              .toLowerCase() === decodeURIComponent(idOrSlug).trim().toLowerCase()
        ) ||
        null;
    }
  }

  if (!student) {
    return null;
  }

  const { data: attendance, error: attendanceError } = await supabase
    .from("tution_attendance")
    .select("*")
    .eq("user_id", user.id)
    .eq("student_id", student.id)
    .order("date", { ascending: false });

  if (attendanceError) throw attendanceError;

  const { data: fees, error: feesError } = await supabase
    .from("fees")
    .select("*")
    .eq("user_id", user.id)
    .eq("student_id", student.id)
    .order("payment_date", { ascending: false });

  if (feesError) throw feesError;

  return { student, attendance, fees };
};

export const updateStudentSchedule = async (studentId, classDays, classTime) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("User not authenticated");

  const { data, error } = await supabase
    .from("tution_students")
    .update({
      class_days: classDays || [],
      class_time: classTime || "10:00",
    })
    .eq("id", studentId)
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) throw error;
  return data;
};

export const updateStudentVacation = async (studentId, isOnVacation, { dateStr } = {}) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("User not authenticated");

  const { data, error } = await supabase
    .from("tution_students")
    .update({
      status: isOnVacation ? "vacation" : "active",
    })
    .eq("id", studentId)
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) throw error;

  if (isOnVacation) {
    const { error: vacInsertError } = await supabase
      .from("student_vacations")
      .insert({
        user_id: user.id,
        student_id: studentId,
        start_date: dateStr,
        end_date: null,
      });
    if (vacInsertError) throw vacInsertError;
  } else {
    const { error: vacUpdateError } = await supabase
      .from("student_vacations")
      .update({ end_date: dateStr })
      .eq("student_id", studentId)
      .eq("user_id", user.id)
      .is("end_date", null);
    if (vacUpdateError) throw vacUpdateError;
  }

  return data;
};
