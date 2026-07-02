import "./StatsCards.css";

function StatsCards({ plants }) {
  const totalPlantas = plants.length;

  const totalVisualizacoes = plants.reduce(
    (total, planta) => total + planta.views,
    0
  );

  const totalEstoque = plants.reduce(
    (total, planta) => total + planta.stock,
    0
  );

  const valorTotal = plants.reduce(
    (total, planta) => total + planta.price * planta.stock,
    0
  );

  const cards = [
    {
      icon: "🌱",
      titulo: "Plantas",
      valor: totalPlantas,
    },
    {
      icon: "📦",
      titulo: "Estoque",
      valor: totalEstoque,
    },
    {
      icon: "👀",
      titulo: "Visualizações",
      valor: totalVisualizacoes,
    },
    {
      icon: "💰",
      titulo: "Valor em Estoque",
      valor: `R$ ${valorTotal.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      })}`,
    },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.titulo}>
          <div className="stat-icon">
            {card.icon}
          </div>

          <div className="stat-info">
            <span>{card.titulo}</span>

            <h2>{card.valor}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;