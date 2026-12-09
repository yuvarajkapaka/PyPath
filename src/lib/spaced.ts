/** Dates and spaced-repetition intervals shared by the Python lesson reviews and the DSA reviews. */

/** A local calendar day as "YYYY-MM-DD" (sorts as text). */
export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** The dayKey `days` days after `from`. */
export function addDays(days: number, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return dayKey(d);
}

/** Days until the next review, by stage. */
export const REVIEW_DAYS = [1, 3, 7, 15];

/** Stage reached after the last review interval. */
export const REVIEW_MASTERED = REVIEW_DAYS.length;
