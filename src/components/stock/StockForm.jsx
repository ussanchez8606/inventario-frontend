import { useState, useEffect } from "react";
import { getDepositos } from "../../services/depositoService";
import { getProductos } from "../../services/productoService";
import { createStock } from "../../services/stockService";
import toast from "react-hot-toast";

function StockForm({ idProducto, onSuccess, onCancel }) {
  const [depositos, setDepositos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [selectedProducto, setSelectedProducto] = useState(idProducto || "");
  const [selectedDeposito, setSelectedDeposito] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDepositos = async () => {
      try {
        const data = await getDepositos();
        setDepositos(data);
      } catch (error) {
        console.error("Error al obtener depósitos", error);
        toast.error("Error al obtener depósitos");
      }
    };

    fetchDepositos();

    if (!idProducto) {
      const fetchProductos = async () => {
        try {
          const data = await getProductos();
          setProductos(data);
        } catch (error) {
          console.error("Error al obtener productos", error);
          toast.error("Error al obtener productos");
        }
      };

      fetchProductos();
    }
  }, [idProducto]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createStock({
        id_producto: Number(selectedProducto),
        id_deposito: Number(selectedDeposito),
        cantidad: Number(cantidad),
      });
      toast.success("¡Stock creado exitosamente!");
      setSelectedDeposito("");
      setCantidad("");
      setError(null);
      onSuccess();
    } catch (error) {
      console.error("Error al crear stock", error);
      toast.error("Error al crear stock");
      setError("Hubo un error al guardar el stock.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-6 space-y-4"
    >
      <div>
        <label
          htmlFor="producto"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Producto
        </label>
        <select
          id="producto"
          value={selectedProducto}
          onChange={(e) => setSelectedProducto(e.target.value)}
          disabled={!!idProducto}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-700 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          required
        >
          <option value="">Seleccione un producto</option>
          {productos.map((producto) => (
            <option key={producto.id} value={producto.id}>
              {producto.neumatico
                ? `${producto.neumatico.medida} - ${producto.neumatico.marca} - ${producto.neumatico.modelo}`
                : producto.categoria?.nombre}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="deposito"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Depósito
        </label>
        <select
          id="deposito"
          value={selectedDeposito}
          onChange={(e) => setSelectedDeposito(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-700 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          required
        >
          <option value="">Seleccione un depósito</option>
          {depositos.map((deposito) => (
            <option key={deposito.id} value={deposito.id}>
              {deposito.nombre}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="cantidad"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Cantidad
        </label>
        <input
          type="number"
          id="cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          min="1"
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-700 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          required
        />
      </div>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <div className="flex justify-end gap-4">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md shadow-sm flex items-center gap-2 transition duration-300"
        >
          Guardar
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-md shadow-sm flex items-center gap-2 transition duration-300"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default StockForm;
