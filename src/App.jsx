import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Navigation from "./components/Navigation";
import Header from "./components/Header";
import Modal from "./components/Modal";
import TransactionForm from "./components/TransactionForm";
import { useTransactions } from "./hooks/useTransactions";
import { useCategories } from "./hooks/useCategories";
import { useState } from "react";
import Transactions from "./pages/Transactions";
import Categories from "./pages/Categories";
import Statistics from "./pages/Statistics";

function App() {
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7),
  );

  const {
    filteredTransactions,
    addTransaction,
    categoryTotals,
    balance,
    totalExpenses,
    totalIncome,
    deleteTransaction,
    updateTransaction,
    transactions,
  } = useTransactions(selectedMonth);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAddTransaction = () => {
    if (!title || !amount) return;

    addTransaction(title, amount, type, category, date);

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Jedzenie");
    setDate(new Date().toISOString().split("T")[0]);

    setIsFormOpen(false);
  };

  const { categories } = useCategories();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Inne");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  return (
    <div className='app'>
      <Header
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
      />
      <Routes>
        <Route
          path='/'
          element={
            <Dashboard
              filteredTransactions={filteredTransactions}
              categoryTotals={categoryTotals}
              balance={balance}
              totalExpenses={totalExpenses}
              totalIncome={totalIncome}
              categories={categories}
            />
          }
        />
        <Route
          path='/transactions'
          element={
            <Transactions
              filteredTransactions={filteredTransactions}
              categories={categories}
              deleteTransaction={deleteTransaction}
              updateTransaction={updateTransaction}
            />
          }
        />
        <Route path='/categories' element={<Categories />} />
        <Route
          path='/statistics'
          element={
            <Statistics
              filteredTransactions={filteredTransactions}
              totalIncome={totalIncome}
              totalExpenses={totalExpenses}
              transactions={transactions}
              selectedMonth={selectedMonth}
              categoryTotals={categoryTotals}
            />
          }
        />
      </Routes>
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
        <TransactionForm
          title={title}
          amount={amount}
          type={type}
          category={category}
          categories={categories}
          date={date}
          setTitle={setTitle}
          setAmount={setAmount}
          setType={setType}
          setCategory={setCategory}
          setDate={setDate}
          addTransaction={handleAddTransaction}
        />
      </Modal>
      <Navigation openModal={() => setIsFormOpen(true)} />
    </div>
  );
}

export default App;
