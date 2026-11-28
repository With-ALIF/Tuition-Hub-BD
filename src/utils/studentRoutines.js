const DAY_MAP = {
  sat: "Saturday",
  saturday: "Saturday",
  sun: "Sunday",
  sunday: "Sunday",
  mon: "Monday",
  monday: "Monday",
  tue: "Tuesday",
  tuesday: "Tuesday",
  wed: "Wednesday",
  wednesday: "Wednesday",
  thu: "Thursday",
  thursday: "Thursday",
  fri: "Friday",
  friday: "Friday",
};

const computeEndTime = (startTime) => {
  const [h, m] = String(startTime || "10:00").split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return "11:00";
  const endH = (h + 1) % 24;
  return `${String(endH).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

export const buildRoutinesFromStudents = (students = []) => {
  const result = [];
  for (const student of students) {
    if (!student || student.status === "finished") continue;
    const days = Array.isArray(student.class_days) ? student.class_days : [];
    const startTime = student.class_time || "10:00";
    const endTime = computeEndTime(startTime);
    const className = student.class || student.batch || student.name || "";
    const seenDays = new Set();

    for (const rawDay of days) {
      const normalized = DAY_MAP[String(rawDay || "").trim().toLowerCase()];
      if (!normalized || seenDays.has(normalized)) continue;
      seenDays.add(normalized);
      result.push({
        id: `${student.id}_${normalized}`,
        user_id: student.user_id,
        className,
        day: normalized,
        startTime,
        endTime,
        subject: student.subject || "Class",
        student_id: student.id,
      });
    }
  }
  return result;
};
