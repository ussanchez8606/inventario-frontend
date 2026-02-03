import { useState, useEffect } from "react";
import {
  createCategoria,
  updateCategoria,
} from "../../../services/categoriaService";
import { FaSave, FaTimes } from "react-icons/fa";

function CategoriaForm({ onSuccess, onCancel, initialData }) {
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const categoriaData = { nombre };
      if (initialData) {
        await updateCategoria(initialData.id, categoriaData);
      } else {
        await createCategoria(categoriaData);
      }
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al guardar categoría", error);
      setError("Hubo un error al guardar la categoría.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Categoría" : "Nueva Categoría"}
      </h2>

      {error && <div className="mb-4 text-red-500">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Nombre
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            <FaSave />
            {initialData ? "Actualizar" : "Crear"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            <FaTimes />
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default CategoriaForm;
