import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function TransactionsByCategoryChart({ transactions }) {
  const data = Object.values(
    transactions.reduce((acc, transaction) => {
      if (!acc[transaction.category]) {
        acc[transaction.category] = {
          category: transaction.category,
          count: 0,
        };
      }

      acc[transaction.category].count += 1;

      return acc;
    }, {}),
  );

  if (data.length === 0) {
    return (
      <div className='chart-card'>
        <h2>Liczba transakcji wg kategorii</h2>
        <p>Brak danych do wyświetlenia.</p>
      </div>
    );
  }

  return (
    <div className='chart-card'>
      <h2>Liczba transakcji wg kategorii</h2>

      <div className='chart'>
        <ResponsiveContainer width='100%' height={260}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='category' />
            <YAxis allowDecimals={false} />
            <Tooltip />

            <Bar dataKey='count' fill='#ffec81' radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TransactionsByCategoryChart;
