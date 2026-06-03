"use client";

import { useState, useEffect } from "react";
import { Event } from "../../types";
import { useStoreContext } from "../../context/StoreContext";

interface Props {
  initial?: Event;
  defaultDate?: string;
  onClose: () => void;
}

export function EventModal({ initial, defaultDate, onClose }: Props) {
  const { categories, addEvent, updateEvent } = useStoreContext();

  const [type, setType] = useState<"income" | "expense">(initial?.type ?? "expense");
  const [amount, setAmount] = useState(initial ? String(initial.amount) : "");
  const [date, setDate] = useState(initial?.date ?? defaultDate ?? "");
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [memo, setMemo] = useState(initial?.memo ?? "");

  const filtered = categories.filter((c) => c.type === type);

  useEffect(() => {
    if (!filtered.find((c) => c.id === categoryId)) {
      setCategoryId(filtered[0]?.id ?? "");
    }
  }, [type]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(amount, 10);
    if (!date || isNaN(parsed) || parsed <= 0) return;
    const payload = { type, amount: parsed, date, categoryId, memo: memo || undefined };
    if (initial) {
      updateEvent({ ...initial, ...payload });
    } else {
      addEvent(payload);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
            {initial ? "予定を編集" : "予定を追加"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 種別 */}
          <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
            {(["expense", "income"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`flex-1 py-2 text-sm font-medium transition-colors ${
                  type === t
                    ? t === "expense"
                      ? "bg-red-500 text-white"
                      : "bg-green-500 text-white"
                    : "bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                }`}
              >
                {t === "expense" ? "支出" : "収入"}
              </button>
            ))}
          </div>

          {/* 金額 */}
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">金額（円）</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={1}
              placeholder="例: 50000"
              required
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* 日付 */}
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">日付</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* カテゴリ */}
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">カテゴリ</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {filtered.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* メモ */}
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">メモ（任意）</label>
            <input
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="例: 6月分電気代"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
          >
            {initial ? "更新" : "追加"}
          </button>
        </form>
      </div>
    </div>
  );
}
