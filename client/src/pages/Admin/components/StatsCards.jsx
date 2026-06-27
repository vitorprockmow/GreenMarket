import "./StatsCards.css";

function StatsCards() {
  return (
    <div className="cards">
      <div className="card">
        <h3>🌱 Plantas</h3>
        <p>12</p>
      </div>

      <div className="card">
        <h3>👀 Visualizações</h3>
        <p>348</p>
      </div>

      <div className="card">
        <h3>📦 Pedidos</h3>
        <p>25</p>
      </div>

      <div className="card">
        <h3>💰 Vendas</h3>
        <p>R$ 3.280</p>
      </div>
    </div>
  );
}

export default StatsCards;