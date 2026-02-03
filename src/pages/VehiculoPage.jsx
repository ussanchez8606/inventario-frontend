import { useState } from "react";
import VehiculoTable from "../components/productos/vehiculo/VehiculoTable";
import VehiculoForm from "../components/productos/vehiculo/VehiculoForm";

function VehiculoPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [vehiculoToEdit, setVehiculoToEdit] = useState(null);

  const handleVehiculoCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setVehiculoToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setVehiculoToEdit(null);
  };

  const handleEdit = (vehiculo) => {
    setVehiculoToEdit(vehiculo);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Vehículos
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nuevo Vehículo
          </button>
        )}
      </div>

      {viewForm ? (
        <VehiculoForm
          onSuccess={handleVehiculoCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={vehiculoToEdit}
        />
      ) : (
        <VehiculoTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default VehiculoPage;
