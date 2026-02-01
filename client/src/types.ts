export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface Goal {
  _id: string;
  user: string;
  name: string;
  target: number;
  current: number;
  deadline?: string;
  icon?: string;
  createdAt: string;
}

export interface Expense {
  _id: string;
  user: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
  createdAt: string;
}

export interface Income {
  _id: string;
  user: string;
  amount: number;
  type: 'fixed' | 'variable';
  date: string;
  notes?: string;
  createdAt: string;
}

export interface Saving {
  _id: string;
  user: string;
  method: 'percentage' | 'fixed';
  value: number;
  createdAt: string;
}
