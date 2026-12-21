export const DAYS_SHORT = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

const SHORT_TO_FULL = {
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

const FULL_TO_SHORT = {
  sat: "Sat",
  saturday: "Sat",
  sun: "Sun",
  sunday: "Sun",
  mon: "Mon",
  monday: "Mon",
  tue: "Tue",
  tuesday: "Tue",
  wed: "Wed",
  wednesday: "Wed",
  thu: "Thu",
  thursday: "Thu",
  fri: "Fri",
  friday: "Fri",
};

const cleanTimes = (arr) => {
  const list = (Array.isArray(arr) ? arr : [])
    .map((t) => String(t || "").trim())
    .filter(Boolean);
  return Array.from(new Set(list));
};

export const parseScheduleByDay = (classDays = [], classTime = "") => {
  const schedule = Object.fromEntries(DAYS_SHORT.map((d) => [d, []]));
  const raw = String(classTime || "").trim();

  if (raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        for (const [key, val] of Object.entries(parsed)) {
          const shortDay = FULL_TO_SHORT[key.trim().toLowerCase()];
          if (shortDay) {
            schedule[shortDay] = cleanTimes(val);
          }
        }
        return schedule;
      }
    } catch {
      // Fallback to legacy parsing
    }
  }

  const legacyTimes = cleanTimes(raw.split(","));
  const defaultTimes = legacyTimes.length > 0 ? legacyTimes : ["10:00"];
  for (const rawDay of Array.isArray(classDays) ? classDays : []) {
    const shortDay = FULL_TO_SHORT[String(rawDay || "").trim().toLowerCase()];
    if (shortDay) {
      schedule[shortDay] = [...defaultTimes];
    }
  }
  return schedule;
};

export const serializeScheduleByDay = (scheduleByDay = {}) => {
  const cleanMap = {};
  const activeDays = [];

  for (const day of DAYS_SHORT) {
    const times = cleanTimes(scheduleByDay[day]);
    if (times.length > 0) {
      cleanMap[day] = times;
      activeDays.push(day);
    }
  }

  return {
    class_days: activeDays,
    class_time: Object.keys(cleanMap).length > 0 ? JSON.stringify(cleanMap) : "",
  };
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
    if (!student || student.status === "finished" || student.status === "vacation") continue;
    const schedule = parseScheduleByDay(student.class_days, student.class_time);
    const className = student.class || student.name || "";

    for (const shortDay of DAYS_SHORT) {
      const fullDay = SHORT_TO_FULL[shortDay.toLowerCase()];
      const times = schedule[shortDay] || [];
      for (const startTime of times) {
        result.push({
          id: `${student.id}_${fullDay}_${startTime}`,
          user_id: student.user_id,
          className,
          day: fullDay,
          startTime,
          endTime: computeEndTime(startTime),
          subject: student.subject || "Class",
          student_id: student.id,
        });
      }
    }
  }
  return result;
};
