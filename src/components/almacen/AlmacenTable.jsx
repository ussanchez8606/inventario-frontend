import { useState, useEffect } from "react";
import { getAlmacenes, deleteAlmacen } from "../../services/almacenService";
import { FaEdit, FaTrash } from "react-icons/fa";

function AlmacenTable({ reload, onEdit }) {
  const [almacenes, setAlmacenes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlmacenes = async () => {
      try {
        const data = await getAlmacenes();
        setAlmacenes(data);
      } catch (error) {
        console.error("Error al obtener almacenes", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlmacenes();
  }, [reload]);

  const handleDelete = async (id) => {
    if (confirm("¿Estás seguro que deseas eliminar este almacén?")) {
      try {
        await deleteAlmacen(id);
        setAlmacenes((prev) => prev.filter((a) => a.id !== id));
      } catch (error) {
        console.error("Error al eliminar almacén", error);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Almacenes
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">
          Cargando almacenes...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Nombre</th>
                <th className="py-3 px-6 text-left">Dirección</th>
                <th className="py-3 px-6 text-left">Teléfono</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {almacenes.map((almacen, index) => (
                <tr
                  key={almacen.id}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {almacen.nombre}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {almacen.direccion}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {almacen.telefono}
                  </td>
                  <td className="py-3 px-6 flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(almacen)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEdit /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(almacen.id)}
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

export default AlmacenTable;
