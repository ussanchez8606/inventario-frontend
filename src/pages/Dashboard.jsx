import { useContext, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AuthContext from "../context/AuthContext";
import Card from "../layouts/Card";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const [showWelcome, setShowWelcome] = useState(() => {
    const saved = localStorage.getItem("showWelcome");
    return saved === null ? true : JSON.parse(saved);
  });

  const [greeting, setGreeting] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    localStorage.setItem("showWelcome", JSON.stringify(showWelcome));
  }, [showWelcome]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );

      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      const formattedDate = now.toLocaleDateString("es-ES", options);
      setDate(formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)); // Capitalizar
    };

    updateTime(); // Llamar una vez al cargar
    const interval = setInterval(updateTime, 1000); // Actualizar cada segundo

    return () => clearInterval(interval); // Limpieza
  }, []);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) {
      setGreeting("Buenos días");
    } else if (hour >= 12 && hour < 18) {
      setGreeting("Buenas tardes");
    } else {
      setGreeting("Buenas noches");
    }
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {/* Botón para mostrar bienvenida si está cerrada */}
      {!showWelcome && (
        <div className="flex justify-end">
          <button
            onClick={() => setShowWelcome(true)}
            className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            ⚙️ Mostrar Bienvenida
          </button>
        </div>
      )}

      {/* Tarjeta de Bienvenida con Animación */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md flex items-center gap-6"
          >
            {/* Botón de cerrar */}
            <button
              onClick={() => setShowWelcome(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 dark:hover:text-white text-xl"
            >
              ✖️
            </button>

            {/* Avatar */}
            <img
              src={user?.avatar}
              alt="Avatar"
              className="w-20 h-20 rounded-full border-2 border-blue-500 shadow"
            />
            {/* Info de Bienvenida */}
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
                {greeting}, {user?.name}!
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                ¡Nos alegra verte de nuevo!
              </p>
              {/* Hora y Fecha */}
              <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg">
                🕒 {time}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                📅 {date}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tu grid de Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          icon="📦"
          title="Productos"
          value="120"
          glowColor="dark:hover:shadow-green-400/40"
        />
        <Card
          icon="🛒"
          title="Stock Disponible"
          value="350"
          glowColor="dark:hover:shadow-blue-400/40"
        />
        <Card
          icon="⚠️"
          title="Alertas"
          value="5"
          glowColor="dark:hover:shadow-yellow-400/40"
        />
        <Card
          icon="👥"
          title="Usuarios"
          value="8"
          glowColor="dark:hover:shadow-purple-400/40"
        />
      </div>
    </div>
  );
}

export default Dashboard;
