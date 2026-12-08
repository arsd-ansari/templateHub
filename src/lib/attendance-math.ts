import { round2 } from "@/lib/money";

export type AttendanceInput = {
  calendarDays: number;
  weeklyOffs: number;
  holidays: number;
  present: number;
  paidLeave: number;
  unpaidLeave: number;
  monthlySalary: number;
};

export type AttendanceResult = {
  workingDays: number;
  payableDays: number;
  accounted: number;
  unaccounted: number;
  attendancePct: number;
  payableSalary: number | null;
};

export function calculateAttendance(input: AttendanceInput): AttendanceResult | null {
  const { calendarDays, weeklyOffs, holidays, present, paidLeave, unpaidLeave, monthlySalary } = input;
  const ints = [calendarDays, weeklyOffs, holidays, present, paidLeave, unpaidLeave];
  if (ints.some((n) => !Number.isFinite(n) || n < 0 || !Number.isInteger(n))) return null;
  if (!Number.isFinite(monthlySalary) || monthlySalary < 0) return null;
  if (calendarDays === 0) return null;
  const workingDays = calendarDays - weeklyOffs - holidays;
  if (workingDays < 0) return null;
  const payableDays = present + paidLeave;
  const accounted = present + paidLeave + unpaidLeave;
  const unaccounted = workingDays - accounted;
  const attendancePct = workingDays === 0 ? 0 : round2((present / workingDays) * 100);
  const payableSalary = workingDays === 0 ? 0 : round2((monthlySalary * payableDays) / workingDays);
  return {
    workingDays,
    payableDays,
    accounted,
    unaccounted,
    attendancePct,
    payableSalary: monthlySalary > 0 ? payableSalary : null
  };
}
