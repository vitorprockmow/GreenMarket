import "./Admin.css";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import StatsCards from "./components/StatsCards";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import usePlants from "./hooks/usePlants";

function Admin() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const { plants, addPlant, deletePlant } = usePlants();

  return (
    <div className="admin">
      <Sidebar />

      <main className="content">
        <h1>Painel Administrativo</h1>

        <button
          className="add-button"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          {mostrarFormulario ? "❌ Fechar Formulário" : "➕ Adicionar Planta"}
        </button>

        {mostrarFormulario && (
          <ProductForm addPlant={addPlant} />
        )}

        <StatsCards />

        <ProductTable
          plants={plants}
          deletePlant={deletePlant}
        />
      </main>
    </div>
  );
}

export default Admin;