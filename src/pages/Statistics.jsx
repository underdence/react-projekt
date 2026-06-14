import "../assets/styles/pages/statistics.scss";
import ExpensesOverTimeChart from "../components/ExpensesOverTimeCart";
import IncomeVsExpensesChart from "../components/IncomeVsExpensesChart";
import MonthlyBalanceChart from "../components/MonthlyBalanceChart";
import TransactionsByCategoryChart from "../components/TransactionsByCategoryChart";
import CategoryPieChart from "../components/CategoryPieChart";

function Categories({
  filteredTransactions,
  totalIncome,
  totalExpenses,
  transactions,
  selectedMonth,
  categoryTotals,
}) {
  {
    return (
      <div className='statistics'>
        <CategoryPieChart data={categoryTotals} />
        <ExpensesOverTimeChart transactions={filteredTransactions} />
        <IncomeVsExpensesChart
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
        />
        <MonthlyBalanceChart
          transactions={transactions}
          selectedMonth={selectedMonth}
        />
        <TransactionsByCategoryChart transactions={filteredTransactions} />
      </div>
    );
  }
}

export default Categories;
