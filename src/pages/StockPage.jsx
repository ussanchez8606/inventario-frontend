import { useLocation } from "react-router-dom";
import { useState } from "react";
import StockTable from "../components/stock/StockTable";
import StockForm from "../components/stock/StockForm";
import { FaTimesCircle } from "react-icons/fa"; // Ícono para "Quitar Filtro"

function StocksPage() {
  const location = useLocation();
  const [idProducto, setIdProducto] = useState(
    location.state?.idProducto || null
  );
  const [reload, setReload] = useState(false);
  const [viewForm, setViewForm] = useState(false);

  const handleStockCreated = () => {
    setReload(!reload);
  };

  const handleCancel = () => {
    setViewForm(false);
    setIdProducto(null);
  };

  const handleClearFilter = () => {
    setIdProducto(null);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Stocks
        </h1>

        <div className="flex gap-4">
          {!viewForm && (
            <button
              onClick={() => setViewForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded-md shadow-sm transition duration-300"
            >
              ➕ Nuevo Stock
            </button>
          )}
          {idProducto && !viewForm && (
            <button
              onClick={handleClearFilter}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded-md shadow-sm transition duration-300"
            >
              <FaTimesCircle /> Quitar Filtro
            </button>
          )}
        </div>
      </div>

      {viewForm || idProducto ? (
        <StockForm
          idProducto={idProducto}
          onSuccess={handleStockCreated}
          onCancel={handleCancel}
        />
      ) : (
        <StockTable reload={reload} idProducto={idProducto} />
      )}
    </div>
  );
}

export default StocksPage;
