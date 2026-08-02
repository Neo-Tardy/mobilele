import React, { createContext, useContext, useMemo, useState } from 'react';

const DriverDataContext = createContext(null);
const initialExpenses = [
  { id: 'exp-1', type: 'Fuel', description: 'Diesel - Pampanga stop', amount: 2564, date: 'Aug 2' },
  { id: 'exp-2', type: 'Toll', description: 'NLEX + SCTEX', amount: 580, date: 'Aug 1' },
  { id: 'exp-3', type: 'Miscellaneous', description: 'MISCELLANEOUS', amount: 170, date: 'Aug 1' },
  { id: 'exp-4', type: 'Maintenance', description: 'MAINTENANCE', amount: 370, date: 'Aug 1' },
  { id: 'exp-5', type: 'Fuel', description: 'Diesel - Batangas stop', amount: 2364, date: 'July 2' }
];
export function DriverDataProvider({ children }) {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [advances, setAdvances] = useState([
    { id: 'adv-1', amount: 2000, reason: 'Emergency - Medical', date: 'July 25', status: 'Deducted' },
    { id: 'adv-2', amount: 2000, reason: 'Emergency - Medical', date: 'July 25', status: 'Pending approval' },
    { id: 'adv-3', amount: 2000, reason: 'Emergency - Medical', date: 'July 25', status: 'Deducted' }
  ]);
  const addExpense = (expense) => setExpenses((items) => [{ id: `exp-${Date.now()}`, ...expense, amount: Number(expense.amount) || 0, date: 'Today' }, ...items]);
  const updateExpense = (id, changes) => setExpenses((items) => items.map((item) => item.id === id ? { ...item, ...changes, amount: Number(changes.amount ?? item.amount) } : item));
  const removeExpense = (id) => setExpenses((items) => items.filter((item) => item.id !== id));
  const requestAdvance = (request) => setAdvances((items) => [{ id: `adv-${Date.now()}`, amount: Number(request.amount) || 0, reason: request.reason || 'Personal expense', date: 'Today', status: 'Pending' }, ...items]);
  const value = useMemo(() => ({ expenses, advances, addExpense, updateExpense, removeExpense, requestAdvance }), [expenses, advances]);
  return <DriverDataContext.Provider value={value}>{children}</DriverDataContext.Provider>;
}
export function useDriverData() { const value = useContext(DriverDataContext); if (!value) throw new Error('useDriverData must be used within DriverDataProvider'); return value; }
