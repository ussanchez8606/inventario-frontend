import { useState, useEffect } from "react";
import { createBateria, updateBateria } from "../../../services/bateriaService";
import { createProducto } from "../../../services/productoService"; // Crear producto base
import { FaSave, FaTimes } from "react-icons/fa";

const ID_CATEGORIA_BATERIAS = 4; // Ajusta el ID correcto de Categoría

function BateriaForm({ onSuccess, onCancel, initialData }) {
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [amperaje, setAmperaje] = useState("");
  const [voltaje, setVoltaje] = useState("");
  const [tipo, setTipo] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setMarca(initialData.marca);
      setModelo(initialData.modelo);
      setAmperaje(initialData.amperaje);
      setVoltaje(initialData.voltaje);
      setTipo(initialData.tipo);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) {
        // Actualizar Batería
        await updateBateria(initialData.id_producto, {
          marca,
          modelo,
          amperaje,
          voltaje,
          tipo,
        });
      } else {
        // Crear producto base primero
        const producto = await createProducto(ID_CATEGORIA_BATERIAS);
        const idProducto = producto.id;

        // Crear Batería
        const bateriaData = {
          id_producto: idProducto,
          marca,
          modelo,
          amperaje,
          voltaje,
          tipo,
        };

        await createBateria(bateriaData);
      }
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al guardar batería", error);
      setError("Hubo un error al guardar la batería.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Bateria" : "Nueva Bateria"}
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

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Amperaje
          </label>
          <input
            type="text"
            value={amperaje}
            onChange={(e) => setAmperaje(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Voltaje
          </label>
          <input
            type="text"
            value={voltaje}
            onChange={(e) => setVoltaje(e.target.value)}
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

export default BateriaForm;
