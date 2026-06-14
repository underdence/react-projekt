import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#22c55e",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#ef4444",
  "#6366f1",
  "#6b7280",
];

function CategoryPieChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className='chart-card chart-card--categories'>
        <h2>Wydatki według kategorii</h2>
        <p>Brak danych do wyświetlenia.</p>
      </div>
    );
  }

  return (
    <div className='chart-card chart-card--categories'>
      <h2 className='chard-card__title'>Wydatki według kategorii</h2>

      <div className='chart'>
        <ResponsiveContainer width='100%' height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey='total'
              nameKey='category'
              cx='50%'
              cy='50%'
              outerRadius={75}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CategoryPieChart;
