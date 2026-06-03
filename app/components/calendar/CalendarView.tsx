"use client";

import { useState } from "react";
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  addDays, addMonths, subMonths, format, isSameMonth, isToday, parseISO,
} from "date-fns";
import { ja } from "date-fns/locale";
import { Event, Category } from "../../types";
import { EventModal } from "../shared/EventModal";
import { useStoreContext } from "../../context/StoreContext";

const DOW = ["日", "月", "火", "水", "木", "金", "土"];

export function CalendarView() {
  const { events, categories, deleteEvent } = useStoreContext();
  const [current, setCurrent] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [addingDate, setAddingDate] = useState<string | null>(null);
  const [editEvent, setEditEvent] = useState<Event | null>(null);

  const monthStart = startOfMonth(current);
  const monthEnd = endOfMonth(current);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const weeks: Date[][] = [];
  let day = calStart;
  while (day <= calEnd) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) { week.push(day); day = addDays(day, 1); }
    weeks.push(week);
  }

  const eventsOnDate = (dateStr: string) => events.filter((e) => e.date === dateStr);

  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <button onClick={() => setCurrent(subMonths(current, 1))} className="p-2 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 text-lg">‹</button>
          <span className="font-semibold text-gray-800 dark:text-gray-100">
            {format(current, "yyyy年M月", { locale: ja })}
          </span>
          <button onClick={() => setCurrent(addMonths(current, 1))} className="p-2 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 text-lg">›</button>
        </div>

        <div className="grid grid-cols-7 text-center">
          {DOW.map((d, i) => (
            <span key={d} className={`text-xs py-1 font-medium ${i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-gray-500 dark:text-gray-400"}`}>
              {d}
            </span>
          ))}
        </div>

        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7">
            {week.map((d, di) => {
              const dateStr = format(d, "yyyy-MM-dd");
              const inMonth = isSameMonth(d, current);
              const dayEvents = eventsOnDate(dateStr);
              const incomeTotal = dayEvents.filter((e) => e.type === "income").reduce((s, e) => s + e.amount, 0);
              const expenseTotal = dayEvents.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);

              return (
                <button
                  key={di}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`min-h-[56px] p-1 border border-gray-100 dark:border-gray-700 text-left flex flex-col transition-colors hover:bg-blue-50 dark:hover:bg-gray-700/50 ${!inMonth ? "opacity-30" : ""} ${isToday(d) ? "bg-blue-50 dark:bg-blue-900/20" : ""}`}
                >
                  <span className={`text-xs font-medium mb-0.5 w-5 h-5 flex items-center justify-center ${isToday(d) ? "bg-blue-500 text-white rounded-full" : di === 0 ? "text-red-400" : di === 6 ? "text-blue-400" : "text-gray-700 dark:text-gray-200"}`}>
                    {format(d, "d")}
                  </span>
                  {incomeTotal > 0 && <span className="text-[10px] text-green-600 dark:text-green-400 leading-tight truncate">+¥{incomeTotal.toLocaleString()}</span>}
                  {expenseTotal > 0 && <span className="text-[10px] text-red-500 dark:text-red-400 leading-tight truncate">-¥{expenseTotal.toLocaleString()}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* 日付詳細モーダル */}
      {selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-800 dark:text-gray-100">
                {format(parseISO(selectedDate), "M月d日（E）", { locale: ja })}
              </h2>
              <button onClick={() => setSelectedDate(null)} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
            </div>

            {eventsOnDate(selectedDate).length === 0 && (
              <p className="text-sm text-gray-400">この日の予定はありません</p>
            )}
            <ul className="space-y-2">
              {eventsOnDate(selectedDate).map((e) => {
                const cat = categories.find((c) => c.id === e.categoryId);
                return (
                  <li key={e.id} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: cat?.color ?? "#94a3b8" }} />
                    <span className="flex-1 text-sm text-gray-700 dark:text-gray-200 truncate">
                      {cat?.name}{e.memo ? ` · ${e.memo}` : ""}
                    </span>
                    <span className={`text-sm font-medium flex-shrink-0 ${e.type === "income" ? "text-green-600" : "text-red-500"}`}>
                      {e.type === "income" ? "+" : "-"}¥{e.amount.toLocaleString()}
                    </span>
                    <button onClick={() => { setEditEvent(e); setSelectedDate(null); }} className="text-xs text-blue-500 hover:underline flex-shrink-0">編集</button>
                    <button onClick={() => deleteEvent(e.id)} className="text-xs text-red-400 hover:underline flex-shrink-0">削除</button>
                  </li>
                );
              })}
            </ul>
            <button
              onClick={() => { setAddingDate(selectedDate); setSelectedDate(null); }}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              + この日に予定を追加
            </button>
          </div>
        </div>
      )}

      {addingDate && (
        <EventModal defaultDate={addingDate} onClose={() => setAddingDate(null)} />
      )}
      {editEvent && (
        <EventModal initial={editEvent} onClose={() => setEditEvent(null)} />
      )}
    </>
  );
}
