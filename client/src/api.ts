import axios from 'axios';
import { User, Goal, Expense, Income, Saving } from './types';

const API_BASE = 'http://localhost:5000/api';

export const fetchUser = async (id: string): Promise<User> => {
  const res = await axios.get(`${API_BASE}/users/${id}`);
  return res.data;
};

export const fetchGoals = async (userId: string): Promise<Goal[]> => {
  const res = await axios.get(`${API_BASE}/goals/user/${userId}`);
  return res.data;
};

export const fetchExpenses = async (userId: string): Promise<Expense[]> => {
  const res = await axios.get(`${API_BASE}/expenses/user/${userId}`);
  return res.data;
};

export const fetchIncomes = async (userId: string): Promise<Income[]> => {
  const res = await axios.get(`${API_BASE}/incomes/user/${userId}`);
  return res.data;
};

export const fetchSaving = async (userId: string): Promise<Saving> => {
  const res = await axios.get(`${API_BASE}/savings/user/${userId}`);
  return res.data;
};
