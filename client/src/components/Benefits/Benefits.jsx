import "./Benefits.css";

function Benefits() {
  return (
    <section className="benefits">

      <h2>Por que escolher a GreenMarket?</h2>

      <div className="benefits-container">

        <div className="benefit-card">
          <h3>🌿 Plantas Saudáveis</h3>
          <p>Selecionadas com qualidade para garantir o melhor cultivo.</p>
        </div>

        <div className="benefit-card">
          <h3>🚚 Entrega Rápida</h3>
          <p>Receba seus pedidos com segurança e rapidez.</p>
        </div>

        <div className="benefit-card">
          <h3>💳 Pagamento Seguro</h3>
          <p>Diversas formas de pagamento para sua comodidade.</p>
        </div>

        <div className="benefit-card">
          <h3>🤝 Atendimento Especializado</h3>
          <p>Estamos prontos para ajudar você a escolher a planta ideal.</p>
        </div>

      </div>

    </section>
  );
}

export default Benefits;