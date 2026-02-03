import { useState } from "react";
import AlmacenTable from "../components/almacen/AlmacenTable";
import AlmacenForm from "../components/almacen/AlmacenForm";

function AlmacenesPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [almacenToEdit, setAlmacenToEdit] = useState(null);

  const handleAlmacenCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setAlmacenToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setAlmacenToEdit(null);
  };

  const handleEdit = (almacen) => {
    setAlmacenToEdit(almacen);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Almacenes
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            <span>➕</span> Nuevo Almacén
          </button>
        )}
      </div>

      {viewForm ? (
        <AlmacenForm
          onSuccess={handleAlmacenCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={almacenToEdit}
        />
      ) : (
        <AlmacenTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default AlmacenesPage;
