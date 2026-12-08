"use client";

import { useMemo, useState } from "react";
import { CopyReset, ResultRow, fieldClass } from "@/components/tools/tool-ui";
import { calculateAttendance } from "@/lib/attendance-math";
import { formatInr, parseAmount, parseCount } from "@/lib/money";

const DEFAULTS = {
  calendarDays: "30",
  weeklyOffs: "4",
  holidays: "2",
  present: "20",
  paidLeave: "2",
  unpaidLeave: "1",
  monthlySalary: "30000"
};

export function AttendanceCalculator() {
  const [calendarDays, setCalendarDays] = useState(DEFAULTS.calendarDays);
  const [weeklyOffs, setWeeklyOffs] = useState(DEFAULTS.weeklyOffs);
  const [holidays, setHolidays] = useState(DEFAULTS.holidays);
  const [present, setPresent] = useState(DEFAULTS.present);
  const [paidLeave, setPaidLeave] = useState(DEFAULTS.paidLeave);
  const [unpaidLeave, setUnpaidLeave] = useState(DEFAULTS.unpaidLeave);
  const [monthlySalary, setMonthlySalary] = useState(DEFAULTS.monthlySalary);

  const result = useMemo(() => {
    const days = parseCount(calendarDays);
    const offs = parseCount(weeklyOffs);
    const hols = parseCount(holidays);
    const pres = parseCount(present);
    const paid = parseCount(paidLeave);
    const unpaid = parseCount(unpaidLeave);
    const salary = monthlySalary.trim() === "" ? 0 : parseAmount(monthlySalary);
    if (days === null || offs === null || hols === null || pres === null || paid === null || unpaid === null || salary === null) {
      return null;
    }
    return calculateAttendance({
      calendarDays: days,
      weeklyOffs: offs,
      holidays: hols,
      present: pres,
      paidLeave: paid,
      unpaidLeave: unpaid,
      monthlySalary: salary
    });
  }, [calendarDays, weeklyOffs, holidays, present, paidLeave, unpaidLeave, monthlySalary]);

  const copyText = result
    ? [
        `Working days: ${result.workingDays}`,
        `Payable days: ${result.payableDays}`,
        `Attendance: ${formatInr(result.attendancePct)}%`,
        `Unaccounted days: ${result.unaccounted}`,
        result.payableSalary !== null ? `Payable salary: ₹${formatInr(result.payableSalary)}` : "No salary entered",
        "Helper only. Not a payroll register."
      ].join("\n")
    : "";

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold">
          Calendar days
          <input className={fieldClass} inputMode="numeric" value={calendarDays} onChange={(event) => setCalendarDays(event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Weekly offs
          <input className={fieldClass} inputMode="numeric" value={weeklyOffs} onChange={(event) => setWeeklyOffs(event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Holidays
          <input className={fieldClass} inputMode="numeric" value={holidays} onChange={(event) => setHolidays(event.target.value)} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold">
          Present days
          <input className={fieldClass} inputMode="numeric" value={present} onChange={(event) => setPresent(event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Paid leave
          <input className={fieldClass} inputMode="numeric" value={paidLeave} onChange={(event) => setPaidLeave(event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Unpaid leave
          <input className={fieldClass} inputMode="numeric" value={unpaidLeave} onChange={(event) => setUnpaidLeave(event.target.value)} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold">
        Monthly salary (₹) — optional, for prorata pay
        <input className={fieldClass} inputMode="decimal" value={monthlySalary} onChange={(event) => setMonthlySalary(event.target.value)} />
      </label>
      {result ? (
        <div className="grid gap-2">
          <div className="text-sm font-semibold">Result</div>
          <ResultRow label="Working days" value={String(result.workingDays)} />
          <ResultRow label="Payable days (present + paid leave)" value={String(result.payableDays)} />
          <ResultRow label="Unaccounted days" value={String(result.unaccounted)} />
          <ResultRow label="Attendance %" value={`${formatInr(result.attendancePct)}%`} />
          {result.payableSalary !== null ? (
            <ResultRow label="Payable salary" value={`₹${formatInr(result.payableSalary)}`} strong />
          ) : (
            <p className="text-sm text-[var(--muted-foreground)]">Add a monthly salary to see prorata pay.</p>
          )}
          {result.unaccounted !== 0 ? (
            <p className="text-sm text-[var(--muted-foreground)]">
              Unaccounted days are working days not marked present, paid leave, or unpaid leave. Check the register before you pay.
            </p>
          ) : null}
          <CopyReset
            text={copyText}
            onReset={() => {
              setCalendarDays(DEFAULTS.calendarDays);
              setWeeklyOffs(DEFAULTS.weeklyOffs);
              setHolidays(DEFAULTS.holidays);
              setPresent(DEFAULTS.present);
              setPaidLeave(DEFAULTS.paidLeave);
              setUnpaidLeave(DEFAULTS.unpaidLeave);
              setMonthlySalary(DEFAULTS.monthlySalary);
            }}
          />
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Enter whole numbers for days. Salary can be blank.</p>
      )}
    </form>
  );
}
