
import React, { useEffect, useState } from 'react';
import { User, Goal, Expense, Income, Saving } from './types';
import { fetchUser, fetchGoals, fetchExpenses, fetchIncomes, fetchSaving } from './api';
import { CurrencyDollarIcon, FlagIcon, UserCircleIcon, BellIcon, Cog6ToothIcon, PlusCircleIcon, ChartPieIcon, ShoppingCartIcon } from '@heroicons/react/24/solid';

const USER_ID = 'replace_with_real_user_id'; // TODO: Replace with actual user id from auth

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [saving, setSaving] = useState<Saving | null>(null);

  useEffect(() => {
    // Fetch all dashboard data
    async function loadData() {
      try {
        const [u, g, e, i, s] = await Promise.all([
          fetchUser(USER_ID),
          fetchGoals(USER_ID),
          fetchExpenses(USER_ID),
          fetchIncomes(USER_ID),
          fetchSaving(USER_ID),
        ]);
        setUser(u);
        setGoals(g);
        setExpenses(e);
        setIncomes(i);
        setSaving(s);
      } catch (err) {
        // fallback: show nothing
      }
    }
    loadData();
  }, []);

  // Calculate dashboard values
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalSavings = saving ? (saving.method === 'percentage' ? totalIncome * (saving.value / 100) : saving.value) : 0;
  const balance = totalIncome - totalExpenses - totalSavings;

  // Goal progress
  const mainGoals = goals.slice(0, 2);

  // Spending breakdown (simple)
  const categoryTotals: { [cat: string]: number } = {};
  expenses.forEach(e => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });
  const breakdown = Object.entries(categoryTotals).map(([cat, amt]) => ({ cat, amt }));
  const totalSpent = totalExpenses;

  // Recent transactions (expenses + incomes, sorted)
  const transactions = [
    ...expenses.map(e => ({
      type: 'expense',
      label: e.category,
      amount: -e.amount,
      date: e.date,
      notes: e.notes,
    })),
    ...incomes.map(i => ({
      type: 'income',
      label: i.type === 'fixed' ? 'Salary' : 'Income',
      amount: i.amount,
      date: i.date,
      notes: i.notes,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#101c16] text-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <UserCircleIcon className="w-10 h-10 text-green-400 bg-[#16281f] rounded-full p-1" />
          <div>
            <div className="text-xs text-green-400">WELCOME BACK</div>
            <div className="font-bold text-lg">Hi, {user ? user.name : '...'}</div>
          </div>
        </div>
        <div className="relative">
          <BellIcon className="w-7 h-7 text-white bg-[#16281f] rounded-full p-1" />
        </div>
      </header>

      {/* Balance Card */}
      <section className="mx-4 rounded-2xl bg-gradient-to-b from-green-400 to-green-600 p-6 shadow-lg mb-4">
        <div className="text-sm tracking-widest text-[#1a2e23] font-semibold">TOTAL BALANCE</div>
        <div className="text-3xl font-extrabold text-black mb-2">${totalIncome.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</div>
        <div className="flex justify-between text-xs text-white/90 mb-2">
          <div>Monthly Savings<br /><span className="text-green-100 font-bold">+${totalSavings.toLocaleString(undefined, {minimumFractionDigits:2})}</span></div>
          <div>Remaining Budget<br /><span className="text-white font-bold">${balance.toLocaleString(undefined, {minimumFractionDigits:2})}</span></div>
        </div>
        <button className="w-full mt-2 bg-[#16281f] text-white rounded-lg py-2 font-semibold">View Statement</button>
      </section>

      {/* Goal Progress */}
      <section className="mx-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <div className="font-bold text-lg">Goal Progress</div>
          <button className="text-green-400 text-sm">See All</button>
        </div>
        <div className="flex gap-3">
          {mainGoals.map(goal => (
            <div key={goal._id} className="flex-1 bg-[#16281f] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <FlagIcon className="w-6 h-6 text-green-400" />
                <span className="font-semibold">{goal.name}</span>
              </div>
              <div className="text-xs text-white/60 mb-1">{Math.round((goal.current/goal.target)*100)}% COMPLETE</div>
              <div className="w-full bg-[#22382b] rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: `${Math.round((goal.current/goal.target)*100)}%` }}></div>
              </div>
              <div className="text-xs mt-1 font-bold">${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Spending Breakdown */}
      <section className="mx-4 mb-4 bg-[#16281f] rounded-2xl p-4">
        <div className="flex justify-between items-center mb-2">
          <div className="font-bold">Spending Breakdown</div>
          <span className="bg-[#22382b] text-xs px-2 py-1 rounded-lg">This Month</span>
        </div>
        <div className="flex items-center gap-4">
          {/* Donut chart placeholder */}
          <div className="relative w-24 h-24">
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <circle cx="18" cy="18" r="16" fill="#22382b" />
              {breakdown.reduce((acc, {cat, amt}, i) => {
                const prev = acc.total;
                const pct = amt / totalSpent;
                const dash = pct * 100;
                acc.total += dash;
                acc.elems.push(
                  <circle
                    key={cat}
                    cx="18" cy="18" r="16"
                    fill="none"
                    stroke={i === 0 ? '#4ade80' : i === 1 ? '#38bdf8' : '#a78bfa'}
                    strokeWidth="4"
                    strokeDasharray={`${dash} ${100-dash}`}
                    strokeDashoffset={100 - prev}
                  />
                );
                return acc;
              }, {total:0, elems:[]} as any).elems}
              <text x="18" y="21" textAnchor="middle" fill="#fff" fontSize="8">${totalSpent.toLocaleString()}</text>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold">${totalSpent.toLocaleString()}</span>
              <span className="text-xs text-white/60">SPENT</span>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {breakdown.map(({cat, amt}, i) => (
              <div key={cat} className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full inline-block ${i === 0 ? 'bg-green-400' : i === 1 ? 'bg-blue-400' : 'bg-purple-400'}`}></span>
                <span className="flex-1 text-sm">{cat}</span>
                <span className="font-bold">${amt.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="mx-4 mb-24">
        <div className="font-bold text-lg mb-2">Recent Transactions</div>
        <div className="bg-[#16281f] rounded-xl divide-y divide-[#22382b]">
          {transactions.map((tx, i) => (
            <div key={i} className="flex items-center gap-3 p-3">
              <div className="bg-[#22382b] rounded-full p-2">
                {tx.type === 'expense' ? <ShoppingCartIcon className="w-6 h-6 text-red-400" /> : <CurrencyDollarIcon className="w-6 h-6 text-green-400" />}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{tx.label}</div>
                <div className="text-xs text-white/60">{new Date(tx.date).toLocaleString()}</div>
              </div>
              <div className={`font-bold ${tx.amount < 0 ? 'text-red-400' : 'text-green-400'}`}>{tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation with Glowing Center Button */}
      <nav className="fixed bottom-0 left-0 right-0 flex justify-between items-center px-6 py-2 bg-[#16281f] border-t border-[#22382b] z-10">
        <button className="flex flex-col items-center text-green-400">
          <ChartPieIcon className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-white/60">
          <Cog6ToothIcon className="w-6 h-6" />
          <span className="text-xs">Analysis</span>
        </button>
        <button className="relative -top-6 bg-green-400 rounded-full p-2 shadow-lg shadow-green-400/40">
          <PlusCircleIcon className="w-12 h-12 text-[#101c16]" />
        </button>
        <button className="flex flex-col items-center text-white/60">
          <FlagIcon className="w-6 h-6" />
          <span className="text-xs">Goals</span>
        </button>
        <button className="flex flex-col items-center text-white/60">
          <UserCircleIcon className="w-6 h-6" />
          <span className="text-xs">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
