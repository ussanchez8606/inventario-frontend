import { useState } from "react";
import CategoriaTable from "../components/productos/categoria/CategoriaTable";
import CategoriaForm from "../components/productos/categoria/CategoriaForm";

function CategoriaPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [categoriaToEdit, setCategoriaToEdit] = useState(null);

  const handleCategoriaCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setCategoriaToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setCategoriaToEdit(null);
  };

  const handleEdit = (categoria) => {
    setCategoriaToEdit(categoria);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Categorías
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nueva Categoría
          </button>
        )}
      </div>

      {viewForm ? (
        <CategoriaForm
          onSuccess={handleCategoriaCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={categoriaToEdit}
        />
      ) : (
        <CategoriaTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default CategoriaPage;
