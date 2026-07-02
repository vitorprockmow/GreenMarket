import "./DashboardChart.css";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function DashboardChart({ plants }) {
  const data = plants.map((planta) => ({
    name: planta.name,
    estoque: planta.stock,
  }));

  return (
    <div className="chart-card">
      <h2>📊 Estoque por Planta</h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="estoque"
            radius={[8, 8, 0, 0]}
            fill="#2e7d32"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DashboardChart;