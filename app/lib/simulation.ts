import { Account, DayBalance, Event } from "../types";
import { addDays, format, isBefore, isEqual, parseISO } from "date-fns";

export function simulate(account: Account, events: Event[]): DayBalance[] {
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.length === 0) return [];

  const start = account.baseDate;
  const end = sorted[sorted.length - 1].date;

  const result: DayBalance[] = [];
  let balance = account.baseBalance;
  let current = parseISO(start);
  const endDate = parseISO(end);

  while (isBefore(current, endDate) || isEqual(current, endDate)) {
    const dateStr = format(current, "yyyy-MM-dd");
    const dayEvents = sorted.filter((e) => e.date === dateStr);
    for (const e of dayEvents) {
      balance += e.type === "income" ? e.amount : -e.amount;
    }
    result.push({ date: dateStr, balance, events: dayEvents });
    current = addDays(current, 1);
  }

  return result;
}

export function getUsableMoney(
  today: string,
  simulation: DayBalance[],
  events: Event[],
  reserve: number
): { usable: number; nextIncomeDate: string | null; minBalance: number } {
  const nextIncome = events
    .filter((e) => e.type === "income" && e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  if (!nextIncome) {
    const todayEntry = simulation.find((d) => d.date >= today);
    const minBalance = todayEntry ? todayEntry.balance : 0;
    return { usable: Math.max(0, minBalance - reserve), nextIncomeDate: null, minBalance };
  }

  const range = simulation.filter(
    (d) => d.date >= today && d.date <= nextIncome.date
  );

  const minBalance =
    range.length > 0
      ? Math.min(...range.map((d) => d.balance))
      : (simulation.find((d) => d.date >= today)?.balance ?? 0);

  return {
    usable: Math.max(0, minBalance - reserve),
    nextIncomeDate: nextIncome.date,
    minBalance,
  };
}
