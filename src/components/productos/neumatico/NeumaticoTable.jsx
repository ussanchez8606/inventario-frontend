import { useState, useEffect } from "react";
import {
  getNeumaticos,
  deleteNeumatico,
} from "../../../services/neumaticoService";

import { FaEdit, FaTrash, FaEye } from "react-icons/fa"; // ⬅️ Icono nuevo FaEye

function NeumaticoTable({ reload, onEdit, onViewStock }) {
  const [neumaticos, setNeumaticos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNeumaticos = async () => {
      try {
        const data = await getNeumaticos();
        setNeumaticos(data);
      } catch (error) {
        console.error("Error al obtener neumáticos", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNeumaticos();
  }, [reload]);

  const handleDelete = async (idProducto) => {
    console.log("Eliminando neumático con ID Producto:", idProducto);
    if (confirm("¿Estás seguro que deseas eliminar este neumático?")) {
      try {
        await deleteNeumatico(idProducto);
        setNeumaticos((prev) =>
          prev.filter((a) => a.id_producto !== idProducto)
        );
      } catch (error) {
        console.error("Error al eliminar neumático", error);
        console.error(error.response?.data || error.message);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Neumáticos
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">
          Cargando neumáticos...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Medida</th>
                <th className="py-3 px-6 text-left">Marca</th>
                <th className="py-3 px-6 text-left">Modelo</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {neumaticos.map((neumatico, index) => (
                <tr
                  key={neumatico.id_producto}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {neumatico.medida}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {neumatico.marca}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {neumatico.modelo}
                  </td>
                  <td className="py-3 px-6 flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(neumatico)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEdit /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(neumatico.id_producto)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaTrash /> Eliminar
                    </button>
                    <button
                      onClick={() => onViewStock(neumatico)} // ⬅️ Nuevo botón
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEye /> Ver Stock
                    </button>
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

export default NeumaticoTable;
