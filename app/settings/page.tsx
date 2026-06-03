"use client";

import { useState } from "react";
import { useStoreContext } from "../context/StoreContext";
import { Category } from "../types";

export default function SettingsPage() {
  const {
    account, setAccount,
    categories, addCategory, updateCategory, deleteCategory,
    hydrated,
  } = useStoreContext();

  const [baseDate, setBaseDate] = useState(account.baseDate);
  const [baseBalance, setBaseBalance] = useState(String(account.baseBalance));
  const [reserve, setReserve] = useState(String(account.reserve));
  const [saved, setSaved] = useState(false);

  const [catName, setCatName] = useState("");
  const [catType, setCatType] = useState<"income" | "expense">("expense");
  const [catColor, setCatColor] = useState("#94a3b8");
  const [editCat, setEditCat] = useState<Category | null>(null);

  if (!hydrated) return null;

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setAccount({
      baseDate,
      baseBalance: parseInt(baseBalance, 10) || 0,
      reserve: parseInt(reserve, 10) || 0,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    if (editCat) {
      updateCategory({ ...editCat, name: catName, type: catType, color: catColor });
      setEditCat(null);
    } else {
      addCategory({ name: catName, type: catType, color: catColor });
    }
    setCatName("");
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-8">
      <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">設定</h1>

      {/* 基準残高 */}
      <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm space-y-4">
        <h2 className="font-semibold text-gray-700 dark:text-gray-200">口座・基準残高</h2>
        <form onSubmit={handleSaveAccount} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">基準日</label>
            <input
              type="date"
              value={baseDate}
              onChange={(e) => setBaseDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">基準残高（円）</label>
            <input
              type="number"
              value={baseBalance}
              onChange={(e) => setBaseBalance(e.target.value)}
              min={0}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">予備ライン（円）</label>
            <input
              type="number"
              value={reserve}
              onChange={(e) => setReserve(e.target.value)}
              min={0}
              placeholder="0"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
          >
            {saved ? "保存しました ✓" : "保存"}
          </button>
        </form>
      </section>

      {/* カテゴリ管理 */}
      <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm space-y-4">
        <h2 className="font-semibold text-gray-700 dark:text-gray-200">カテゴリ管理</h2>

        <form onSubmit={handleAddCategory} className="space-y-3">
          <div className="flex gap-2">
            {(["expense", "income"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setCatType(t)}
                className={`flex-1 py-1.5 text-sm rounded-lg transition-colors ${catType === t ? (t === "expense" ? "bg-red-500 text-white" : "bg-green-500 text-white") : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"}`}
              >
                {t === "expense" ? "支出" : "収入"}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="カテゴリ名"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <input
              type="color"
              value={catColor}
              onChange={(e) => setCatColor(e.target.value)}
              className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer p-0.5"
            />
            <button type="submit" className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors">
              {editCat ? "更新" : "追加"}
            </button>
          </div>
          {editCat && (
            <button type="button" onClick={() => { setEditCat(null); setCatName(""); }} className="text-sm text-gray-400 hover:underline">
              キャンセル
            </button>
          )}
        </form>

        {(["income", "expense"] as const).map((t) => (
          <div key={t}>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
              {t === "income" ? "収入カテゴリ" : "支出カテゴリ"}
            </p>
            <ul className="space-y-1">
              {categories.filter((c) => c.type === t).map((c) => (
                <li key={c.id} className="flex items-center gap-2 py-1">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                  <span className="flex-1 text-sm text-gray-700 dark:text-gray-200">{c.name}</span>
                  <button
                    onClick={() => { setEditCat(c); setCatName(c.name); setCatType(c.type); setCatColor(c.color); }}
                    className="text-xs text-blue-500 hover:underline"
                  >編集</button>
                  <button onClick={() => deleteCategory(c.id)} className="text-xs text-red-400 hover:underline">削除</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
