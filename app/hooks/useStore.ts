"use client";

import { useState, useEffect, useCallback } from "react";
import { Account, Category, Event } from "../types";
import { DEFAULT_CATEGORIES } from "../lib/defaults";
import { format } from "date-fns";

const KEYS = {
  account: "kakeibo_account",
  categories: "kakeibo_categories",
  events: "kakeibo_events",
};

const defaultAccount: Account = {
  baseDate: format(new Date(), "yyyy-MM-dd"),
  baseBalance: 0,
  reserve: 0,
};

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useStore() {
  const [account, setAccountState] = useState<Account>(defaultAccount);
  const [categories, setCategoriesState] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [events, setEventsState] = useState<Event[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setAccountState(load(KEYS.account, defaultAccount));
    setCategoriesState(load(KEYS.categories, DEFAULT_CATEGORIES));
    setEventsState(load(KEYS.events, []));
    setHydrated(true);
  }, []);

  const setAccount = useCallback((a: Account) => {
    setAccountState(a);
    save(KEYS.account, a);
  }, []);

  const addEvent = useCallback((e: Omit<Event, "id">) => {
    setEventsState((prev) => {
      const next = [...prev, { ...e, id: crypto.randomUUID() }];
      save(KEYS.events, next);
      return next;
    });
  }, []);

  const updateEvent = useCallback((e: Event) => {
    setEventsState((prev) => {
      const next = prev.map((x) => (x.id === e.id ? e : x));
      save(KEYS.events, next);
      return next;
    });
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEventsState((prev) => {
      const next = prev.filter((x) => x.id !== id);
      save(KEYS.events, next);
      return next;
    });
  }, []);

  const addCategory = useCallback((c: Omit<Category, "id">) => {
    setCategoriesState((prev) => {
      const next = [...prev, { ...c, id: crypto.randomUUID() }];
      save(KEYS.categories, next);
      return next;
    });
  }, []);

  const updateCategory = useCallback((c: Category) => {
    setCategoriesState((prev) => {
      const next = prev.map((x) => (x.id === c.id ? c : x));
      save(KEYS.categories, next);
      return next;
    });
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategoriesState((prev) => {
      const next = prev.filter((x) => x.id !== id);
      save(KEYS.categories, next);
      return next;
    });
  }, []);

  return {
    account, setAccount,
    categories, addCategory, updateCategory, deleteCategory,
    events, addEvent, updateEvent, deleteEvent,
    hydrated,
  };
}
