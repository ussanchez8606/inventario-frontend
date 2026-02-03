import { useState } from "react";
import AceiteTable from "../components/productos/aceite/AceiteTable";
import AceiteForm from "../components/productos/aceite/AceiteForm";

function AceitePage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [aceiteToEdit, setAceiteToEdit] = useState(null);

  const handleAceiteCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setAceiteToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setAceiteToEdit(null);
  };

  const handleEdit = (aceite) => {
    setAceiteToEdit(aceite);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Aceites
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nuevo Aceite
          </button>
        )}
      </div>

      {viewForm ? (
        <AceiteForm
          onSuccess={handleAceiteCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={aceiteToEdit}
        />
      ) : (
        <AceiteTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default AceitePage;
