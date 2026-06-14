import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function MonthlyBalanceChart({ transactions, selectedMonth }) {
  const getLastThreeMonths = () => {
    const months = [];

    const currentDate = new Date(`${selectedMonth}-01`);

    for (let i = 2; i >= 0; i--) {
      const date = new Date(currentDate);
      date.setMonth(currentDate.getMonth() - i);

      months.push(date.toISOString().slice(0, 7));
    }

    return months;
  };

  const data = getLastThreeMonths().map((month) => {
    const monthTransactions = transactions.filter((transaction) =>
      transaction.date?.startsWith(month),
    );

    const income = monthTransactions
      .filter((transaction) => transaction.type === "income")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expenses = monthTransactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    return {
      month,
      balance: income - expenses,
    };
  });

  if (data.every((item) => item.balance === 0)) {
    return (
      <div className='chart-card'>
        <h2>Saldo z ostatnich 3 miesięcy</h2>
        <p>Brak danych do wyświetlenia.</p>
      </div>
    );
  }
  return (
    <div className='chart-card'>
      <h2>Saldo z ostatnich 3 miesięcy</h2>

      <div className='chart'>
        <ResponsiveContainer width='100%' height={260}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='month' />
            <YAxis />
            <Tooltip />

            <Bar fill='#6c4df6' dataKey='balance' radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlyBalanceChart;
