import { useState } from "react";
import BateriaTable from "../components/productos/bateria/BateriaTable";
import BateriaForm from "../components/productos/bateria/BateriaForm";

function BateriaPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [bateriaToEdit, setBateriaToEdit] = useState(null);

  const handleBateriaCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setBateriaToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setBateriaToEdit(null);
  };

  const handleEdit = (bateria) => {
    setBateriaToEdit(bateria);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Baterías
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nueva Batería
          </button>
        )}
      </div>

      {viewForm ? (
        <BateriaForm
          onSuccess={handleBateriaCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={bateriaToEdit}
        />
      ) : (
        <BateriaTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default BateriaPage;
