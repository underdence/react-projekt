import { useEffect, useState } from "react";

export function useTransactions(selectedMonth) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");

    return saved ? JSON.parse(saved) : [];
  });

  const filteredTransactions = transactions.filter(
  (transaction) =>
    transaction.date &&
    transaction.date.startsWith(selectedMonth)
    );

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (title, amount, type, category, date) => {
    const newTransaction = {
      id: crypto.randomUUID(),
      title,
      amount: Number(amount),
      type,
      category,
      date,
    };

    setTransactions([
      newTransaction,
      ...transactions,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(
        (transaction) => transaction.id !== id
      )
    );
  };

  const updateTransaction = (id, updatedTransaction) => {
  setTransactions(
    transactions.map((transaction) =>
      transaction.id === id
        ? { ...transaction, ...updatedTransaction }
        : transaction
    )
  );
};

  const totalIncome = filteredTransactions
  .filter((transaction) => transaction.type === "income")
  .reduce((sum, transaction) => sum + transaction.amount, 0);
  
  const totalExpenses = filteredTransactions
  .filter((transaction) => transaction.type === "expense")
  .reduce((sum, transaction) => sum + transaction.amount, 0);

  const categoryTotals = Object.values(
  filteredTransactions.reduce((acc, transaction) => {
    if (transaction.type !== "expense") {
      return acc;
    }

    if (!acc[transaction.category]) {
      acc[transaction.category] = {
        category: transaction.category,
        total: 0,
      };
    }

    acc[transaction.category].total += transaction.amount;

    return acc;
  }, {})
    );

const balance = totalIncome - totalExpenses;

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    totalExpenses,
    totalIncome,
    balance,
    categoryTotals,
    filteredTransactions,
    updateTransaction,
  };
}