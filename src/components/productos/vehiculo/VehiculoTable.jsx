import { useState, useEffect } from "react";
import {
  getVehiculos,
  deleteVehiculo,
} from "../../../services/vehiculoService";
import { FaEdit, FaTrash } from "react-icons/fa";

function VehiculoTable({ reload, onEdit }) {
  const [vehiculos, setVehiculos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehiculos = async () => {
      try {
        const data = await getVehiculos();
        setVehiculos(data);
      } catch (error) {
        console.error("Error al obtener vehículos", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehiculos();
  }, [reload]);

  const handleDelete = async (idProducto) => {
    if (confirm("¿Estás seguro que deseas eliminar este vehículo?")) {
      try {
        await deleteVehiculo(idProducto);
        setVehiculos((prev) =>
          prev.filter((v) => v.id_producto !== idProducto)
        );
      } catch (error) {
        console.error("Error al eliminar vehículo", error);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Lista de Vehículos
      </h2>

      {loading ? (
        <p className="text-gray-700 dark:text-gray-300">
          Cargando vehículos...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-700 rounded-lg overflow-hidden text-center">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                <th className="py-3 px-6">#</th>
                <th className="py-3 px-6 text-left">Marca</th>
                <th className="py-3 px-6 text-left">Modelo</th>
                <th className="py-3 px-6 text-left">Año</th>
                <th className="py-3 px-6 text-left">Color</th>
                <th className="py-3 px-6 text-left">Matrícula</th>
                <th className="py-3 px-6 text-left">Chasis</th>
                <th className="py-3 px-6">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vehiculos.map((vehiculo, index) => (
                <tr
                  key={vehiculo.id_producto}
                  className="border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <td className="py-3 px-6 text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {vehiculo.marca}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {vehiculo.modelo}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {vehiculo.anio}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {vehiculo.color}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {vehiculo.matricula}
                  </td>
                  <td className="py-3 px-6 text-left text-gray-800 dark:text-white">
                    {vehiculo.numero_chasis}
                  </td>
                  <td className="py-3 px-6 flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(vehiculo)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                    >
                      <FaEdit /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(vehiculo.id_producto)}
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

export default VehiculoTable;
