import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function toStudentSlug(name) {
  return encodeURIComponent(
    String(name || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
  );
}
