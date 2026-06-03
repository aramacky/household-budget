"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { DayBalance } from "../../types";
import { format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

interface Props {
  data: DayBalance[];
  reserve: number;
  today: string;
}

const fmt = (v: number) => `¥${v.toLocaleString()}`;

export function BalanceChart({ data, reserve, today }: Props) {
  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
        予定を追加するとグラフが表示されます
      </div>
    );
  }

  const chartData = data.map((d) => ({
    date: d.date,
    label: format(parseISO(d.date), "M/d", { locale: ja }),
    balance: d.balance,
  }));

  const minBalance = Math.min(...data.map((d) => d.balance));
  const yMin = Math.min(minBalance, reserve) - 10000;

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tickFormatter={(v) => `¥${(v / 10000).toFixed(0)}万`}
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={false}
          domain={[yMin, "auto"]}
          width={56}
        />
        <Tooltip
          formatter={(v) => [fmt(Number(v)), "残高"]}
          labelFormatter={(l) => l}
          contentStyle={{ fontSize: 12 }}
        />
        {reserve > 0 && (
          <ReferenceLine y={reserve} stroke="#f97316" strokeDasharray="4 2" label={{ value: "予備", fontSize: 10, fill: "#f97316" }} />
        )}
        <ReferenceLine x={format(parseISO(today), "M/d", { locale: ja })} stroke="#3b82f6" strokeDasharray="4 2" />
        <Area
          type="monotone"
          dataKey="balance"
          stroke="#3b82f6"
          strokeWidth={2}
          fill="url(#balanceGrad)"
          dot={false}
          activeDot={{ r: 4 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
