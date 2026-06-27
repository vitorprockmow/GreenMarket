import "./Products.css";

function Products() {
  return (
    <section className="products">

      <h2>🌿 Plantas em Destaque</h2>

      <div className="products-grid">

        <div className="product-card">
          <img src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=500" alt="Monstera" />
          <h3>Costela-de-Adão</h3>
          <p>R$ 89,90</p>
          <button>Comprar</button>
        </div>

        <div className="product-card">
          <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500" alt="Samambaia" />
          <h3>Samambaia</h3>
          <p>R$ 49,90</p>
          <button>Comprar</button>
        </div>

        <div className="product-card">
          <img src="https://images.unsplash.com/photo-1463320726281-696a485928c7?w=500" alt="Suculenta" />
          <h3>Suculenta</h3>
          <p>R$ 24,90</p>
          <button>Comprar</button>
        </div>

      </div>

    </section>
  );
}

export default Products;