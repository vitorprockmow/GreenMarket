import "./Categories.css";

function Categories() {
  return (
    <section className="categories">

      <h2>Categorias</h2>

      <div className="categories-grid">

        <div className="category-card">
          🌿
          <h3>Plantas</h3>
        </div>

        <div className="category-card">
          🌸
          <h3>Flores</h3>
        </div>

        <div className="category-card">
          🌳
          <h3>Árvores</h3>
        </div>

        <div className="category-card">
          🪴
          <h3>Vasos</h3>
        </div>

      </div>

    </section>
  );
}

export default Categories;