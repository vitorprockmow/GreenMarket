function ProductForm({
  mostrarFormulario,
  setMostrarFormulario,
  novaPlanta,
  setNovaPlanta,
  adicionarPlanta,
  editando,
  salvarEdicao,
}) {
  function handleChange(e) {
    setNovaPlanta({
      ...novaPlanta,
      [e.target.name]: e.target.value,
    });
  }

  function handleImage(e) {
    const file = e.target.files[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setNovaPlanta({
      ...novaPlanta,
      image: imageUrl,
    });
  }

  if (!mostrarFormulario) return null;

  return (
    <div className="form-card">
      <h2>
        {editando ? "Editar Planta" : "Nova Planta"}
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Nome da planta"
        value={novaPlanta.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="price"
        placeholder="Preço"
        value={novaPlanta.price}
        onChange={handleChange}
      />

      <input
        type="number"
        name="stock"
        placeholder="Estoque"
        value={novaPlanta.stock}
        onChange={handleChange}
      />

      <input
        type="text"
        name="category"
        placeholder="Categoria"
        value={novaPlanta.category}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Descrição"
        value={novaPlanta.description}
        onChange={handleChange}
      />

      <label className="image-label">
        Imagem da Planta
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {novaPlanta.image && (
        <div className="image-preview">
          <img
            src={novaPlanta.image}
            alt="Prévia da planta"
          />
        </div>
      )}

      <div className="form-buttons">
        <button
          className="save-button"
          onClick={editando ? salvarEdicao : adicionarPlanta}
        >
          {editando ? "Salvar Alterações" : "Salvar Planta"}
        </button>

        <button
          className="cancel-button"
          onClick={() => setMostrarFormulario(false)}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}

export default ProductForm;