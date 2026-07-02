import "./CategoryChart.css";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#2E7D32",
  "#66BB6A",
  "#81C784",
  "#A5D6A7",
  "#43A047",
  "#388E3C",
];

function CategoryChart({ plants }) {
  const categorias = {};

  plants.forEach((planta) => {
    categorias[planta.category] =
      (categorias[planta.category] || 0) + 1;
  });

  const data = Object.keys(categorias).map((categoria) => ({
    name: categoria,
    value: categorias[categoria],
  }));

  return (
    <div className="pie-card">
      <h2>🌿 Plantas por Categoria</h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={110}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CategoryChart;