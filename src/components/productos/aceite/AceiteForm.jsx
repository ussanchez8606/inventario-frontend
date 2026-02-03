import { useState, useEffect } from "react";
import { createAceite, updateAceite } from "../../../services/aceiteService";
import { createProducto } from "../../../services/productoService"; // Crear producto base
import { FaSave, FaTimes } from "react-icons/fa";

const ID_CATEGORIA_ACEITES = 3; // Ajusta el ID correcto de Categoría

function AceiteForm({ onSuccess, onCancel, initialData }) {
  const [marca, setMarca] = useState("");
  const [tipo, setTipo] = useState("");
  const [viscosidad, setViscosidad] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setMarca(initialData.marca);
      setTipo(initialData.tipo);
      setViscosidad(initialData.viscosidad);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) {
        // Actualizar aceite
        await updateAceite(initialData.id_producto, {
          marca,
          tipo,
          viscosidad,
        });
      } else {
        // Crear producto base primero
        const producto = await createProducto(ID_CATEGORIA_ACEITES);
        const idProducto = producto.id;

        // Crear aceite
        const aceiteData = {
          id_producto: idProducto,
          marca,
          tipo,
          viscosidad,
        };

        await createAceite(aceiteData);
      }
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al guardar aceite", error);
      setError("Hubo un error al guardar el aceite.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Aceite" : "Nuevo Aceite"}
      </h2>

      {error && <div className="mb-4 text-red-500">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Marca
          </label>
          <input
            type="text"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Tipo
          </label>
          <input
            type="text"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Viscosidad
          </label>
          <input
            type="text"
            value={viscosidad}
            onChange={(e) => setViscosidad(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            <FaSave /> {initialData ? "Actualizar" : "Crear"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold flex items-center gap-2 px-5 py-2 rounded transition"
          >
            <FaTimes /> Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default AceiteForm;
