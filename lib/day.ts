import { differenceInCalendarDays } from "date-fns";
import { toZonedTime } from "date-fns-tz";
const TZ = process.env.TIMEZONE || "Asia/Kolkata";
export function getDayNumber(now: Date, startDate: Date) {
  const zn = toZonedTime(now, TZ);
  const zs = toZonedTime(startDate, TZ);
  const diff = differenceInCalendarDays(zn, zs) + 1;
  if (diff < 1 || diff > 45) return 0;
  return diff;
}