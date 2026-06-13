import { useState } from "react";
import "./assets/styles/main.scss";
import TransactionCard from "./components/TransactionCard";
import TransactionForm from "./components/TransactionForm";
import CategoryPieChart from "./components/CategoryPieChart";
import Navigation from "./components/Navigation";
import Header from "./components/Header";
import { useTransactions } from "./hooks/useTransactions";
import { useCategories } from "./hooks/useCategories";
import SummaryCards from "./components/SummaryCards";
import Modal from "./components/modal";
// import { Routes, Route } from "react-router-dom";

function App() {
  // <Routes>
  //   <Route path='/' element={<Dashboard />} />
  //   <Route path='/transactions' element={<Transactions />} />
  //   <Route path='/statistics' element={<Statistics />} />
  //   <Route path='/categories' element={<Categories />} />
  // </Routes>;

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
  } = useTransactions(selectedMonth);

  const { categories } = useCategories();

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

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Inne");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const latestTransactions = [...filteredTransactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className='app'>
      <Header
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
      />

      <SummaryCards
        balance={balance}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
      />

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

      <div className='transactions'>
        <h2 className='transactions-title'>Ostatnie transakcje</h2>
        {latestTransactions.length === 0 ? (
          <p>Brak transakcji w tym miesiącu.</p>
        ) : (
          latestTransactions.map((transaction) => (
            <TransactionCard key={transaction.id} transaction={transaction} />
          ))
        )}
      </div>
      <CategoryPieChart data={categoryTotals} />
      <Navigation
        openModal={() => {
          setIsFormOpen(true);
        }}
      />
    </div>
  );
}

export default App;
