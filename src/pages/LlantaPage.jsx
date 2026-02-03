import { useState } from "react";
import LlantaTable from "../components/productos/llanta/LlantaTable";
import LlantaForm from "../components/productos/llanta/LlantaForm";

function LlantaPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [llantaToEdit, setllantaToEdit] = useState(null);

  const handleLlantaCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setllantaToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setllantaToEdit(null);
  };

  const handleEdit = (llanta) => {
    setllantaToEdit(llanta);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Llantas
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nueva Llanta
          </button>
        )}
      </div>

      {viewForm ? (
        <LlantaForm
          onSuccess={handleLlantaCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={llantaToEdit}
        />
      ) : (
        <LlantaTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default LlantaPage;
