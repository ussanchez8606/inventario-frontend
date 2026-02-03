import { useState } from "react";
import DepositoTable from "../components/deposito/DepositoTable";
import DepositoForm from "../components/deposito/DepositoForm";

function DepositosPage() {
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);
  const [depositoToEdit, setDepositoToEdit] = useState(null);

  const handleDepositoCreatedOrUpdated = () => {
    setReload(!reload);
    setViewForm(false);
    setDepositoToEdit(null);
  };

  const handleCancel = () => {
    setViewForm(false);
    setDepositoToEdit(null);
  };

  const handleEdit = (deposito) => {
    setDepositoToEdit(deposito);
    setViewForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Depósitos
        </h1>

        {!viewForm && (
          <button
            onClick={() => setViewForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            ➕ Nuevo Depósito
          </button>
        )}
      </div>

      {viewForm ? (
        <DepositoForm
          onSuccess={handleDepositoCreatedOrUpdated}
          onCancel={handleCancel}
          initialData={depositoToEdit}
        />
      ) : (
        <DepositoTable reload={reload} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default DepositosPage;
