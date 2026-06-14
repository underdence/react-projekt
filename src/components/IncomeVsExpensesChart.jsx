import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

function IncomeVsExpensesChart({ totalIncome, totalExpenses }) {
  const data = [
    {
      name: "Przychody",
      amount: totalIncome,
      color: "#22c55e",
    },
    {
      name: "Wydatki",
      amount: totalExpenses,
      color: "#ef4444",
    },
  ];

  if (totalIncome === 0 && totalExpenses === 0) {
    return (
      <div className='chart-card'>
        <h2>Przychody vs wydatki</h2>
        <p>Brak danych do wyświetlenia.</p>
      </div>
    );
  }
  return (
    <div className='chart-card'>
      <h2>Przychody vs wydatki</h2>

      <div className='chart'>
        <ResponsiveContainer width='100%' height={260}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis />
            <Tooltip />

            <Bar dataKey='amount' radius={[12, 12, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default IncomeVsExpensesChart;
