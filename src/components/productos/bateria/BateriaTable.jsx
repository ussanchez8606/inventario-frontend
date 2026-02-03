import { useState, useEffect } from "react";
import { getBaterias, deleteBateria } from "../../../services/bateriaService";

import { FaEdit, FaTrash } from "react-icons/fa";

function BateriaTable({ reload, onEdit }) {
  const [baterias, setBaterias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBaterias = async () => {
      try {
        const data = await getBaterias();
        setBaterias(data);
      } catch (error) {
        console.error("Error al obtener baterías", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBaterias();
  }, [reload]);

  const handleDelete = async (idProducto) => {
    console.log("Eliminando Batería con ID Producto:", idProducto);
    if (confirm("¿Estás seguro que deseas eliminar esta batería?")) {
      try {
        await deleteBateria(idProducto);
        setBaterias((prev) => prev.filter((a) => a.id_producto !== idProducto));
      } catch (error) {
        console.error("Error al eliminar batería", error);
        console.error(error.response?.data || error.message);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Baterías
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">Cargando baterías...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Marca</th>
                <th className="py-3 px-6 text-left">modelo</th>
                <th className="py-3 px-6 text-left">amperaje</th>
                <th className="py-3 px-6 text-left">voltaje</th>
                <th className="py-3 px-6 text-left">tipo</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {baterias.map((bateria, index) => (
                <tr
                  key={bateria.id_producto}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {bateria.marca}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {bateria.modelo}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {bateria.amperaje}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {bateria.voltaje}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {bateria.tipo}
                  </td>
                  <td className="py-3 px-6 flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(bateria)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEdit /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(bateria.id_producto)}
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

export default BateriaTable;
