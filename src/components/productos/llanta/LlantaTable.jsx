import { useState, useEffect } from "react";
import { getLlantas, deleteLlanta } from "../../../services/llantaService";

import { FaEdit, FaTrash } from "react-icons/fa";

function LlantaTable({ reload, onEdit }) {
  const [llantas, setLlantas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLlantas = async () => {
      try {
        const data = await getLlantas();
        setLlantas(data);
      } catch (error) {
        console.error("Error al obtener llantas", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLlantas();
  }, [reload]);

  const handleDelete = async (idProducto) => {
    console.log("Eliminando Llanta con ID Producto:", idProducto);
    if (confirm("¿Estás seguro que deseas eliminar esta llanta?")) {
      try {
        await deleteLlanta(idProducto);
        setLlantas((prev) => prev.filter((a) => a.id_producto !== idProducto));
      } catch (error) {
        console.error("Error al eliminar llanta", error);
        console.error(error.response?.data || error.message);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Llantas
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">Cargando llantas...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Código</th>
                <th className="py-3 px-6 text-left">Medida</th>
                <th className="py-3 px-6 text-left">Tipo</th>
                <th className="py-3 px-6 text-left">Marca</th>
                <th className="py-3 px-6 text-left">Modelo</th>
                <th className="py-3 px-6 text-left">Orificios</th>
                <th className="py-3 px-6 text-left">Separación</th>
                <th className="py-3 px-6 text-left">Rodado</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {llantas.map((llanta, index) => (
                <tr
                  key={llanta.id_producto}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.codigo}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.medida}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.tipo}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.marca}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.modelo}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.orificios}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.separacion}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {llanta.rodado}
                  </td>
                  <td className="py-3 px-6 flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(llanta)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEdit /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(llanta.id_producto)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaTrash /> Eliminar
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

export default LlantaTable;
