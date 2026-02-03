import { useState, useEffect } from "react";
import {
  getCategorias,
  deleteCategoria,
} from "../../../services/categoriaService";
import { FaEdit, FaTrash } from "react-icons/fa";

function CategoriaTable({ reload, onEdit }) {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const data = await getCategorias();
        setCategorias(data);
      } catch (error) {
        console.error("Error al obtener categorías", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategorias();
  }, [reload]);

  const handleDelete = async (id) => {
    if (confirm("¿Estás seguro que deseas eliminar esta categoría?")) {
      try {
        await deleteCategoria(id);
        setCategorias((prev) => prev.filter((c) => c.id !== id));
      } catch (error) {
        console.error("Error al eliminar categoría", error);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Categorías
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">
          Cargando categorías...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Nombre</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((categoria, index) => (
                <tr
                  key={categoria.id}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {categoria.nombre}
                  </td>
                  <td className="py-3 px-6 flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(categoria)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEdit /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(categoria.id)}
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

export default CategoriaTable;
