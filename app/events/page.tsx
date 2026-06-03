"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";
import { useStoreContext } from "../context/StoreContext";
import { Event } from "../types";
import { EventModal } from "../components/shared/EventModal";

export default function EventsPage() {
  const { events, categories, deleteEvent } = useStoreContext();
  const [editEvent, setEditEvent] = useState<Event | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  const sorted = [...events]
    .filter((e) => filter === "all" || e.type === filter)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">予定一覧</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-full transition-colors"
        >
          + 追加
        </button>
      </div>

      {/* フィルター */}
      <div className="flex gap-2">
        {(["all", "income", "expense"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600"
            }`}
          >
            {f === "all" ? "すべて" : f === "income" ? "収入" : "支出"}
          </button>
        ))}
      </div>

      {sorted.length === 0 && (
        <p className="text-center text-gray-400 py-12">予定がありません</p>
      )}

      <ul className="space-y-2">
        {sorted.map((e) => {
          const cat = categories.find((c) => c.id === e.categoryId);
          return (
            <li key={e.id} className="bg-white dark:bg-gray-800 rounded-xl px-4 py-3 shadow-sm flex items-center gap-3">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: cat?.color ?? "#94a3b8" }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">
                  {cat?.name}{e.memo ? ` · ${e.memo}` : ""}
                </p>
                <p className="text-xs text-gray-400">
                  {format(parseISO(e.date), "yyyy年M月d日（E）", { locale: ja })}
                </p>
              </div>
              <span className={`text-sm font-semibold flex-shrink-0 ${e.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
                {e.type === "income" ? "+" : "-"}¥{e.amount.toLocaleString()}
              </span>
              <button onClick={() => setEditEvent(e)} className="text-xs text-blue-500 hover:underline flex-shrink-0">編集</button>
              <button onClick={() => deleteEvent(e.id)} className="text-xs text-red-400 hover:underline flex-shrink-0">削除</button>
            </li>
          );
        })}
      </ul>

      {showAdd && <EventModal onClose={() => setShowAdd(false)} />}
      {editEvent && <EventModal initial={editEvent} onClose={() => setEditEvent(null)} />}
    </div>
  );
}
