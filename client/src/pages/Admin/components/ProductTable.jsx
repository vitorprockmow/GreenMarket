import "./ProductTable.css";

function ProductTable({ plants, setPlants, editarPlanta }) {
  function excluirPlanta(id) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir esta planta?"
    );

    if (!confirmar) return;

    setPlants(plants.filter((planta) => planta.id !== id));
  }

  function getStatusEstoque(stock) {
    if (stock >= 20) {
      return {
        texto: "🟢 Alto",
        classe: "status status-high",
      };
    }

    if (stock >= 10) {
      return {
        texto: "🟡 Médio",
        classe: "status status-medium",
      };
    }

    return {
      texto: "🔴 Baixo",
      classe: "status status-low",
    };
  }

  function getCategoriaClasse(categoria) {
    switch (categoria) {
      case "Suculentas":
        return "category-badge badge-suculentas";

      case "Plantas Ornamentais":
        return "category-badge badge-ornamentais";

      case "Plantas Trepadeiras":
        return "category-badge badge-trepadeiras";

      default:
        return "category-badge";
    }
  }

  return (
    <>
      <h2 className="table-title">🌿 Lista de Plantas</h2>

      <table className="plants-table">
        <thead>
          <tr>
            <th>Foto</th>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Status</th>
            <th>Visualizações</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {plants.map((planta) => {
            const status = getStatusEstoque(planta.stock);

            return (
              <tr key={planta.id}>
                <td>
                  <img
                    src={planta.image || "/uploads/minha-planta.jpg.webp"}
                    alt={planta.name}
                    className="plant-image"
                    onError={(e) => {
                      e.target.src = "/uploads/minha-planta.jpg.webp";
                    }}
                  />
                </td>

                <td className="plant-name">
                  {planta.name}
                </td>

                <td>
                  <span className={getCategoriaClasse(planta.category)}>
                    {planta.category}
                  </span>
                </td>

                <td className="price">
                  R$ {Number(planta.price).toFixed(2)}
                </td>

                <td className="stock">
                  {planta.stock}
                </td>

                <td>
                  <span className={status.classe}>
                    {status.texto}
                  </span>
                </td>

                <td>{planta.views}</td>

                <td className="actions">
                  <button
                    className="edit-button"
                    onClick={() => editarPlanta(planta)}
                  >
                    ✏️
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => excluirPlanta(planta.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default ProductTable;