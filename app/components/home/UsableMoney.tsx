"use client";

import { format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

interface Props {
  usable: number;
  minBalance: number;
  reserve: number;
  nextIncomeDate: string | null;
}

export function UsableMoney({ usable, minBalance, reserve, nextIncomeDate }: Props) {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white space-y-2">
      <p className="text-sm font-medium opacity-80">今使えるお金</p>
      <p className="text-5xl font-bold tracking-tight">
        ¥{usable.toLocaleString()}
      </p>
      {reserve > 0 && (
        <p className="text-xs opacity-70">
          最低残高 ¥{minBalance.toLocaleString()} − 予備 ¥{reserve.toLocaleString()}
        </p>
      )}
      {nextIncomeDate && (
        <p className="text-xs opacity-80 mt-1">
          次の収入: {format(parseISO(nextIncomeDate), "M月d日（E）", { locale: ja })} まで
        </p>
      )}
      {!nextIncomeDate && (
        <p className="text-xs opacity-70">次の収入予定が未登録です</p>
      )}
    </div>
  );
}
