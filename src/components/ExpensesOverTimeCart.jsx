import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function ExpensesOverTimeChart({ transactions }) {
  const expensesByDate = Object.values(
    transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((acc, transaction) => {
        if (!acc[transaction.date]) {
          acc[transaction.date] = {
            date: transaction.date,
            total: 0,
          };
        }

        acc[transaction.date].total += transaction.amount;

        return acc;
      }, {}),
  ).sort((a, b) => new Date(a.date) - new Date(b.date));

  if (expensesByDate.length === 0) {
    return (
      <div className='chart-card'>
        <h2>Wydatki w czasie</h2>
        <p>Brak danych do wyświetlenia.</p>
      </div>
    );
  }

  return (
    <div className='chart-card'>
      <h2>Wydatki w czasie</h2>

      <div className='chart'>
        <ResponsiveContainer width='100%' height='220'>
          <LineChart data={expensesByDate}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='date' />
            <YAxis />
            <Tooltip />

            <Line
              type='monotone'
              dataKey='total'
              stroke='#ef4444'
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpensesOverTimeChart;
