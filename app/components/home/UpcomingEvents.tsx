"use client";

import { Event, Category } from "../../types";
import { format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

interface Props {
  events: Event[];
  categories: Category[];
  today: string;
}

export function UpcomingEvents({ events, categories, today }: Props) {
  const upcoming = events
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  if (upcoming.length === 0) {
    return <p className="text-sm text-gray-400">直近の予定はありません</p>;
  }

  return (
    <ul className="space-y-2">
      {upcoming.map((e) => {
        const cat = categories.find((c) => c.id === e.categoryId);
        return (
          <li key={e.id} className="flex items-center gap-3">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: cat?.color ?? "#94a3b8" }}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400 w-14 flex-shrink-0">
              {format(parseISO(e.date), "M/d（E）", { locale: ja })}
            </span>
            <span className="text-sm text-gray-700 dark:text-gray-200 flex-1 truncate">
              {cat?.name ?? ""}
              {e.memo ? ` · ${e.memo}` : ""}
            </span>
            <span
              className={`text-sm font-medium flex-shrink-0 ${
                e.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
              }`}
            >
              {e.type === "income" ? "+" : "-"}¥{e.amount.toLocaleString()}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
