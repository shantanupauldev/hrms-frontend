export interface Tenure {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

export const computeTenure = (
  joinDate: string | Date,
  asOfDate: string | Date = new Date(),
): Tenure | null => {
  const start = new Date(joinDate);
  const end = new Date(asOfDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
    return null;
  }

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const daysInPrevMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += daysInPrevMonth;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  return { years, months, days, totalDays };
};

export const formatTenure = (t: Tenure | null): string => {
  if (!t) return "—";
  const parts: string[] = [];
  if (t.years) parts.push(`${t.years}y`);
  if (t.months) parts.push(`${t.months}m`);
  if (t.days || parts.length === 0) parts.push(`${t.days}d`);
  return parts.join(" ");
};
