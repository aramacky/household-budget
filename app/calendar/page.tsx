"use client";

import { CalendarView } from "../components/calendar/CalendarView";

export default function CalendarPage() {
  return (
    <div className="max-w-lg mx-auto px-2 py-4">
      <h1 className="text-xl font-bold px-2 mb-4 text-gray-800 dark:text-gray-100">カレンダー</h1>
      <CalendarView />
    </div>
  );
}
