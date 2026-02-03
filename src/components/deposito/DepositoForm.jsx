import { useState, useEffect } from "react";
import { createDeposito, updateDeposito } from "../../services/depositoService";
import { getAlmacenes } from "../../services/almacenService";
import { FaSave, FaTimes } from "react-icons/fa";

function DepositoForm({ onSuccess, onCancel, initialData }) {
  const [nombre, setNombre] = useState("");
  const [idAlmacen, setIdAlmacen] = useState("");
  const [almacenes, setAlmacenes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
      setIdAlmacen(initialData.id_almacen);
    }
    fetchAlmacenes();
  }, [initialData]);

  const fetchAlmacenes = async () => {
    try {
      const data = await getAlmacenes();
      setAlmacenes(data);
    } catch (error) {
      console.error("Error al obtener almacenes", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const depositoData = { nombre, id_almacen: idAlmacen };
      if (initialData) {
        await updateDeposito(initialData.id, depositoData);
      } else {
        await createDeposito(depositoData);
      }
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al guardar depósito", error);
      setError("Hubo un error al guardar el depósito.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Depósito" : "Nuevo Depósito"}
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

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Almacén
          </label>
          <select
            value={idAlmacen}
            onChange={(e) => setIdAlmacen(Number(e.target.value))}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          >
            <option value="">Seleccione un almacén</option>
            {almacenes.map((almacen) => (
              <option key={almacen.id} value={almacen.id}>
                {almacen.nombre}
              </option>
            ))}
          </select>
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

export default DepositoForm;
