import { useState } from "react";
import "./ProductForm.css";

function ProductForm({ addPlant }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((oldForm) => ({
      ...oldForm,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name ||
      !form.category ||
      !form.price ||
      !form.stock
    ) {
      alert("Preencha todos os campos!");
      return;
    }

    addPlant({
      name: form.name,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description,
    });

    setForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
    });
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Nova Planta</h2>

      <input
        type="text"
        name="name"
        placeholder="Nome da planta"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="category"
        placeholder="Categoria"
        value={form.category}
        onChange={handleChange}
      />

      <input
        type="number"
        name="price"
        placeholder="Preço"
        value={form.price}
        onChange={handleChange}
      />

      <input
        type="number"
        name="stock"
        placeholder="Estoque"
        value={form.stock}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Descrição"
        value={form.description}
        onChange={handleChange}
      />

      <button type="submit">
        Salvar Planta
      </button>
    </form>
  );
}

export default ProductForm;