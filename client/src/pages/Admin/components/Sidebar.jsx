import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>🌿 GreenMarket</h2>
      </div>

      <nav>
        <ul>
          <li>📊 Dashboard</li>
          <li>🌱 Plantas</li>
          <li>📦 Pedidos</li>
          <li>👥 Clientes</li>
          <li>📈 Estatísticas</li>
          <li>⚙️ Configurações</li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;