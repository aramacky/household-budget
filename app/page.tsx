"use client";

import { useMemo } from "react";
import { format } from "date-fns";
import { useStoreContext } from "./context/StoreContext";
import { simulate, getUsableMoney } from "./lib/simulation";
import { UsableMoney } from "./components/home/UsableMoney";
import { BalanceChart } from "./components/home/BalanceChart";
import { UpcomingEvents } from "./components/home/UpcomingEvents";
import { EventModal } from "./components/shared/EventModal";
import { useState } from "react";

export default function HomePage() {
  const { account, events, categories, hydrated } = useStoreContext();
  const [showAdd, setShowAdd] = useState(false);
  const today = format(new Date(), "yyyy-MM-dd");

  const simulation = useMemo(() => simulate(account, events), [account, events]);
  const { usable, nextIncomeDate, minBalance } = useMemo(
    () => getUsableMoney(today, simulation, events, account.reserve),
    [today, simulation, events, account.reserve]
  );

  if (!hydrated) return null;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">家計簿</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-full transition-colors"
        >
          + 予定追加
        </button>
      </div>

      <UsableMoney
        usable={usable}
        minBalance={minBalance}
        reserve={account.reserve}
        nextIncomeDate={nextIncomeDate}
      />

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">残高推移</h2>
        <BalanceChart data={simulation} reserve={account.reserve} today={today} />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">直近の予定</h2>
        <UpcomingEvents events={events} categories={categories} today={today} />
      </div>

      {showAdd && <EventModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}
