import "./ProductTable.css";

function ProductTable({ plants, deletePlant }) {
  return (
    <>
      <h2 className="table-title">Lista de Plantas</h2>

      <table className="plants-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Visualizações</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {plants.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhuma planta cadastrada.</td>
            </tr>
          ) : (
            plants.map((plant) => (
              <tr key={plant.id}>
                <td>{plant.name}</td>
                <td>{plant.category}</td>
                <td>R$ {plant.price.toFixed(2)}</td>
                <td>{plant.stock}</td>
                <td>{plant.views}</td>
                <td>
                  <button className="edit-btn">
                    ✏️ Editar
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deletePlant(plant.id)}
                  >
                    🗑️ Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}

export default ProductTable;