import { useState, useEffect } from "react";
import { createLlanta, updateLlanta } from "../../../services/llantaService";
import { createProducto } from "../../../services/productoService"; // Crear producto base
import { FaSave, FaTimes } from "react-icons/fa";

const ID_CATEGORIA_LLANTAS = 5; // Ajusta el ID correcto de Llanta

function LlantaForm({ onSuccess, onCancel, initialData }) {
  const [codigo, setCodigo] = useState("");
  const [medida, setMedida] = useState("");
  const [tipo, setTipo] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [orificios, setOrificios] = useState("");
  const [separacion, setSeparacion] = useState("");
  const [rodado, setRodado] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setCodigo(initialData.codigo);
      setMedida(initialData.medida);
      setTipo(initialData.tipo);
      setMarca(initialData.marca);
      setModelo(initialData.modelo);
      setOrificios(initialData.orificios);
      setSeparacion(initialData.separacion);
      setRodado(initialData.rodado);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) {
        // Actualizar Llanta
        await updateLlanta(initialData.id_producto, {
          codigo,
          medida,
          tipo,
          marca,
          modelo,
          orificios,
          separacion,
          rodado,
        });
      } else {
        // Crear producto base primero
        const producto = await createProducto(ID_CATEGORIA_LLANTAS);
        const idProducto = producto.id;

        // Crear Llanta
        const llantaData = {
          id_producto: idProducto,
          codigo,
          medida,
          tipo,
          marca,
          modelo,
          orificios,
          separacion,
          rodado,
        };

        await createLlanta(llantaData);
      }
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al guardar llanta", error);
      setError("Hubo un error al guardar la llanta.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Llanta" : "Nueva Llanta"}
      </h2>

      {error && <div className="mb-4 text-red-500">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Códido
          </label>
          <input
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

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
            Orificios
          </label>
          <input
            type="number"
            value={orificios}
            onChange={(e) => setOrificios(parseInt(e.target.value))}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Separación
          </label>
          <input
            type="text"
            value={separacion}
            onChange={(e) => setSeparacion(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Rodado
          </label>
          <input
            type="text"
            value={rodado}
            onChange={(e) => setRodado(e.target.value)}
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

export default LlantaForm;
