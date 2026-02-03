import { useState, useEffect } from "react";
import {
  createVehiculo,
  updateVehiculo,
} from "../../../services/vehiculoService";
import { createProducto } from "../../../services/productoService";
import { FaSave, FaTimes } from "react-icons/fa";

const ID_CATEGORIA_VEHICULOS = 2; // Ajusta el ID correcto de Vehículo

function VehiculoForm({ onSuccess, onCancel, initialData }) {
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [anio, setAnio] = useState("");
  const [color, setColor] = useState("");
  const [matricula, setMatricula] = useState("");
  const [numeroMotor, setNumeroMotor] = useState("");
  const [numeroChasis, setNumeroChasis] = useState("");
  const [error, setError] = useState(null);

  // Generar lista de años dinámicamente
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 1990 + 1 },
    (_, i) => 1990 + i
  );

  useEffect(() => {
    if (initialData) {
      setMarca(initialData.marca);
      setModelo(initialData.modelo);
      setAnio(initialData.anio);
      setColor(initialData.color);
      setMatricula(initialData.matricula);
      setNumeroMotor(initialData.numero_motor);
      setNumeroChasis(initialData.numero_chasis);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) {
        await updateVehiculo(initialData.id_producto, {
          marca,
          modelo,
          anio,
          color,
          matricula,
          numero_motor: numeroMotor,
          numero_chasis: numeroChasis,
        });
      } else {
        const producto = await createProducto(ID_CATEGORIA_VEHICULOS);
        const idProducto = producto.id;
        const vehiculoData = {
          id_producto: idProducto,
          marca,
          modelo,
          anio,
          color,
          matricula,
          numero_motor: numeroMotor,
          numero_chasis: numeroChasis,
        };
        await createVehiculo(vehiculoData);
      }
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al guardar vehículo", error);
      setError("Hubo un error al guardar el vehículo.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        {initialData ? "Editar Vehículo" : "Nuevo Vehículo"}
      </h2>

      {error && <div className="mb-4 text-red-500">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campos del formulario */}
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
            Año
          </label>
          <select
            value={anio}
            onChange={(e) => setAnio(parseInt(e.target.value))}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          >
            <option value="">Seleccione un año</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Color
          </label>
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Matrícula
          </label>
          <input
            type="text"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Número Motor
          </label>
          <input
            type="text"
            value={numeroMotor}
            onChange={(e) => setNumeroMotor(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-200 mb-2">
            Número Chasis
          </label>
          <input
            type="text"
            value={numeroChasis}
            onChange={(e) => setNumeroChasis(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        {/* Botones */}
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

export default VehiculoForm;
