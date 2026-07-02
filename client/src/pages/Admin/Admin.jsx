import "./Admin.css";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header/Header";
import StatsCards from "./components/StatsCards";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import DashboardChart from "./components/DashboardChart/DashboardChart";
import CategoryChart from "./components/CategoryChart/CategoryChart";

import plantsData from "../../data/plants";

function Admin() {
  const [plants, setPlants] = useState(plantsData);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [editando, setEditando] = useState(false);

  const [pesquisa, setPesquisa] = useState("");

  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");

  const [novaPlanta, setNovaPlanta] = useState({
    id: null,
    name: "",
    price: "",
    stock: "",
    category: "",
    description: "",
    image: "",
  });

  function adicionarPlanta() {
    if (!novaPlanta.name || !novaPlanta.price || !novaPlanta.stock) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    const nova = {
      ...novaPlanta,
      id: Date.now(),
      price: Number(novaPlanta.price),
      stock: Number(novaPlanta.stock),
      views: 0,
      care: {
        watering: "",
        light: "",
        temperature: "",
        size: "",
      },
    };

    setPlants([...plants, nova]);

    limparFormulario();
  }

  function editarPlanta(planta) {
    setEditando(true);
    setMostrarFormulario(true);
    setNovaPlanta({
      ...planta,
    });
  }

  function salvarEdicao() {
    const listaAtualizada = plants.map((planta) =>
      planta.id === novaPlanta.id
        ? {
            ...novaPlanta,
            price: Number(novaPlanta.price),
            stock: Number(novaPlanta.stock),
          }
        : planta
    );

    setPlants(listaAtualizada);

    limparFormulario();
  }

  function limparFormulario() {
    setNovaPlanta({
      id: null,
      name: "",
      price: "",
      stock: "",
      category: "",
      description: "",
      image: "",
    });

    setMostrarFormulario(false);
    setEditando(false);
  }

  const categorias = [
    "Todas",
    ...new Set(plants.map((planta) => planta.category)),
  ];

  const plantasFiltradas = plants.filter((planta) => {
    const texto = pesquisa.toLowerCase();

    const correspondePesquisa =
      planta.name.toLowerCase().includes(texto) ||
      planta.category.toLowerCase().includes(texto);

    const correspondeCategoria =
      categoriaFiltro === "Todas" ||
      planta.category === categoriaFiltro;

    return correspondePesquisa && correspondeCategoria;
  });

  return (
    <div className="admin">
      <Sidebar />

      <main className="content">
        <Header />

        <div className="top-actions">
          <button
            className="add-button"
            onClick={() => {
              limparFormulario();
              setMostrarFormulario(true);
            }}
          >
            ➕ Adicionar Planta
          </button>

          <div className="filters">
            <input
              className="search-input"
              type="text"
              placeholder="🔍 Pesquisar plantas..."
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
            />

            <select
              className="category-select"
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
            >
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ProductForm
          mostrarFormulario={mostrarFormulario}
          setMostrarFormulario={setMostrarFormulario}
          novaPlanta={novaPlanta}
          setNovaPlanta={setNovaPlanta}
          adicionarPlanta={adicionarPlanta}
          editando={editando}
          salvarEdicao={salvarEdicao}
        />

        <StatsCards plants={plants} />

        <div className="charts-grid">
          <DashboardChart plants={plants} />
          <CategoryChart plants={plants} />
        </div>

        <ProductTable
          plants={plantasFiltradas}
          setPlants={setPlants}
          editarPlanta={editarPlanta}
        />
      </main>
    </div>
  );
}

export default Admin;