import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NeumaticoTable from "../components/productos/neumatico/NeumaticoTable";
import NeumaticoForm from "../components/productos/neumatico/NeumaticoForm";

function NeumaticoPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [neumaticoToEdit, setNeumaticoToEdit] = useState(null);

  const navigate = useNavigate();

  const handleNuematicoCreatedOrUpdated = (idProducto) => {
    if (idProducto) {
      // Redirigir a stock con idProducto
      navigate("/stocks", { state: { idProducto } });
    } else {
      setReload(!reload);
      setViewForm(false);
      setNeumaticoToEdit(null);
    }
  };

  const handleCancel = () => {
    setViewForm(false);
    setNeumaticoToEdit(null);
  };

  const handleEdit = (neumatico) => {
    setNeumaticoToEdit(neumatico);
    setViewForm(true);
  };

  const handleViewStock = (neumatico) => {
    // 🚀 Navegamos a stocks filtrando por id_producto
    navigate("/stocks", { state: { idProducto: neumatico.id_producto } });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Neumáticos
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nuevo Neumático
          </button>
        )}
      </div>

      {viewForm ? (
        <NeumaticoForm
          onSuccess={handleNuematicoCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={neumaticoToEdit}
        />
      ) : (
        <NeumaticoTable
          reload={reload}
          onEdit={handleEdit}
          onViewStock={handleViewStock} // 👈 NUEVO
        />
      )}
    </div>
  );
}

export default NeumaticoPage;
