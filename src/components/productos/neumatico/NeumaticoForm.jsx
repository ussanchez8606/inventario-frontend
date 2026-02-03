import { useState, useEffect } from "react";
import {
  createNeumatico,
  updateNeumatico,
} from "../../../services/neumaticoService";
import { createProducto } from "../../../services/productoService"; // Crear producto base
import { FaSave, FaTimes } from "react-icons/fa";

const ID_CATEGORIA_NEUMATICOS = 1; // Ajusta el ID correcto de Neumático

function NeumaticoForm({ onSuccess, onCancel, initialData }) {
  const [medida, setMedida] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setMedida(initialData.medida);
      setMarca(initialData.marca);
      setModelo(initialData.modelo);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) {
        // Actualizar neumático
        await updateNeumatico(initialData.id_producto, {
          medida,
          marca,
          modelo,
        });
        setError(null);
        onSuccess(); //para edición no enviamos ID
      } else {
        // Crear producto base primero
        const producto = await createProducto(ID_CATEGORIA_NEUMATICOS);
        const idProducto = producto.id;

        // Crear neumático
        const neumaticoData = {
          id_producto: idProducto,
          medida,
          marca,
          modelo,
        };

        await createNeumatico(neumaticoData);
        setError(null);
        onSuccess(idProducto); //Enviamos el idProducto
      }
    } catch (error) {
      console.error("Error al guardar neumático", error);
      setError("Hubo un error al guardar el neumático.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Neumático" : "Nuevo Neumático"}
      </h2>

      {error && <div className="mb-4 text-red-500">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Medida
          </label>
          <input
            type="text"
            value={medida}
            onChange={(e) => setMedida(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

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
            Modelo
          </label>
          <input
            type="text"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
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

export default NeumaticoForm;
