import "../assets/styles/main.scss";
import TransactionCard from "../components/TransactionCard";
import CategoryPieChart from "../components/CategoryPieChart";
import SummaryCards from "../components/SummaryCards";
import ExpensesOverTimeChart from "../components/ExpensesOverTimeCart";

function Dashboard({
  filteredTransactions = [],
  categoryTotals = [],
  balance = 0,
  totalExpenses = 0,
  totalIncome = 0,
  categories,
}) {
  const latestTransactions = [...filteredTransactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className='dashboard'>
      <SummaryCards
        balance={balance}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
      />

      <div className='transactions'>
        <h2 className='transactions-title'>Ostatnie transakcje</h2>
        {latestTransactions.length === 0 ? (
          <p>Brak transakcji w tym miesiącu.</p>
        ) : (
          latestTransactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
              transaction={transaction}
              categories={categories}
            />
          ))
        )}
      </div>
      <CategoryPieChart data={categoryTotals} />
      <ExpensesOverTimeChart transactions={filteredTransactions} />
    </div>
  );
}

export default Dashboard;
