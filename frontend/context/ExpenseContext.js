import React, { createContext, useContext, useState, useCallback } from 'react';
import { expenseAPI } from '../services/api';

const ExpenseContext = createContext(null);

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ total: 0, count: 0, categorySummary: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all expenses
  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await expenseAPI.getAll();
      setExpenses(res.data.expenses);
      setSummary(res.data.summary);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to load expenses. Check connection.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add expense
  const addExpense = async (data) => {
    const res = await expenseAPI.add(data);
    await fetchExpenses(); // Refresh list
    return res.data;
  };

  // Update expense
  const updateExpense = async (id, data) => {
    const res = await expenseAPI.update(id, data);
    await fetchExpenses();
    return res.data;
  };

  // Delete expense
  const deleteExpense = async (id) => {
    await expenseAPI.delete(id);
    // Optimistic UI update
    setExpenses((prev) => prev.filter((e) => e._id !== id));
    await fetchExpenses(); // re-sync summary
  };

  // Clear state on logout
  const clearExpenses = () => {
    setExpenses([]);
    setSummary({ total: 0, count: 0, categorySummary: [] });
    setError(null);
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        summary,
        loading,
        error,
        fetchExpenses,
        addExpense,
        updateExpense,
        deleteExpense,
        clearExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error('useExpenses must be used within ExpenseProvider');
  return context;
};
