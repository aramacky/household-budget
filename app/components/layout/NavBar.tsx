"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "ホーム" },
  { href: "/calendar", label: "カレンダー" },
  { href: "/events", label: "予定一覧" },
  { href: "/settings", label: "設定" },
];

export function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 flex z-50">
      {NAV.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          className={`flex-1 py-3 text-center text-xs font-medium transition-colors ${
            pathname === n.href
              ? "text-blue-600 dark:text-blue-400"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          {n.label}
        </Link>
      ))}
    </nav>
  );
}
