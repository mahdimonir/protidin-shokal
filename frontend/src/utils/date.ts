import { format, formatDistanceToNow } from "date-fns";
import { bn } from "date-fns/locale";

/**
 * Formats a date to a relative string in Bangla (e.g., "৫ মিনিট আগে")
 * Falls back to a standard date format if more than 24 hours ago.
 */
export const formatRelativeTime = (date: string | Date) => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffInHours = Math.abs(now.getTime() - dateObj.getTime()) / 36e5;

  if (diffInHours < 24) {
    return formatDistanceToNow(dateObj, { addSuffix: true, locale: bn });
  }

  return format(dateObj, "d MMMM, yyyy", { locale: bn });
};

/**
 * Standard date formatting for general use.
 */
export const formatStandardDate = (date: string | Date) => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return format(dateObj, "d MMMM, yyyy", { locale: bn });
};
