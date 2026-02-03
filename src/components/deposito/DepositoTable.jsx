import { useState, useEffect } from "react";
import { getDepositos, deleteDeposito } from "../../services/depositoService";
import { FaEdit, FaTrash } from "react-icons/fa";

function DepositoTable({ reload, onEdit }) {
  const [depositos, setDepositos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepositos = async () => {
      try {
        const data = await getDepositos();
        setDepositos(data);
      } catch (error) {
        console.error("Error al obtener depósitos", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDepositos();
  }, [reload]);

  const handleDelete = async (id) => {
    if (confirm("¿Estás seguro que deseas eliminar este depósito?")) {
      try {
        await deleteDeposito(id);
        setDepositos((prev) => prev.filter((d) => d.id !== id));
      } catch (error) {
        console.error("Error al eliminar depósito", error);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Depósitos
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">
          Cargando depósitos...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Nombre</th>
                <th className="py-3 px-6 text-left">Almacén</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {depositos.map((deposito, index) => (
                <tr
                  key={deposito.id}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {deposito.nombre}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {deposito.almacen?.nombre}
                  </td>
                  <td className="py-3 px-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(deposito)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                      >
                        <FaEdit /> Editar
                      </button>
                      <button
                        onClick={() => handleDelete(deposito.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"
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

export default DepositoTable;
