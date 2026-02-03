import { useState, useEffect } from "react";
import { getStocks, deleteStock } from "../../services/stockService";
import { FaEdit, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

function StockTable({ reload, onEdit, idProducto }) {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const data = await getStocks();
        setStocks(data);
      } catch (error) {
        console.error("Error al obtener stocks", error);
        toast.error("Error al obtener stocks");
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, [reload]);

  const handleDelete = async (id) => {
    if (confirm("¿Estás seguro que deseas eliminar este stock?")) {
      try {
        await deleteStock(id);
        setStocks((prev) => prev.filter((d) => d.id !== id));
        toast.success("¡Stock eliminado exitosamente!");
      } catch (error) {
        console.error("Error al eliminar stock", error);
        toast.error("Error al eliminar stock");
      }
    }
  };

  const filteredStocks = idProducto
    ? stocks.filter((stock) => stock.id_producto === idProducto)
    : stocks;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de stocks
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">Cargando stocks...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wider">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Producto</th>
                <th className="py-3 px-6 text-left">Depósito</th>
                <th className="py-3 px-6 text-left">Cantidad</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredStocks.map((stock, index) => (
                <tr
                  key={stock.id}
                  className="border-b dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition duration-200"
                >
                  <td className="py-3 px-6 text-gray-700 dark:text-gray-200">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-700 dark:text-gray-200">
                    {stock.producto?.neumatico
                      ? `${stock.producto.neumatico.medida} — ${stock.producto.neumatico.marca} — ${stock.producto.neumatico.modelo}`
                      : stock.producto.categoria?.nombre ||
                        "Producto Desconocido"}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-700 dark:text-gray-200">
                    {stock.deposito?.nombre}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-700 dark:text-gray-200">
                    {stock.cantidad}
                  </td>
                  <td className="py-3 px-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(stock)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-3 py-1 rounded-md shadow-sm flex items-center gap-1 transition duration-300"
                      >
                        <FaEdit /> Editar
                      </button>
                      <button
                        onClick={() => handleDelete(stock.id)}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-1 rounded-md shadow-sm flex items-center gap-1 transition duration-300"
                      >
                        <FaTrash /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StockTable;
