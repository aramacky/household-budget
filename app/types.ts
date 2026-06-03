export interface Account {
  baseDate: string;
  baseBalance: number;
  reserve: number;
}

export interface Category {
  id: string;
  name: string;
  type: "income" | "expense";
  color: string;
}

export interface Event {
  id: string;
  type: "income" | "expense";
  amount: number;
  date: string;
  categoryId: string;
  memo?: string;
}

export interface DayBalance {
  date: string;
  balance: number;
  events: Event[];
}
