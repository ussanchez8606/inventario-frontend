import { Menu } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useContext, useState } from "react"; // <-- Importar useState
import { useNavigate, Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import DarkModeToggle from "../layouts/DarkModeToggle";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isProductMenuOpen, setProductMenuOpen] = useState(false); // <-- Nuevo estado para hover

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/30 dark:bg-gray-700/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 dark:text-white">
          Inventario
        </div>

        {/* Menú */}
        <div className="hidden md:flex gap-6 items-center">
          <Link
            to="/dashboard"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Dashboard
          </Link>

          {/* Productos con Submenú - Hover */}
          {/* Productos con Submenú - Hover */}
          <div
            className="relative"
            onMouseEnter={() => setProductMenuOpen(true)}
            onMouseLeave={() => setProductMenuOpen(false)}
          >
            <button className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
              Productos
            </button>

            <AnimatePresence>
              {isProductMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute mt-2 w-48 origin-top-left bg-white dark:bg-gray-800 shadow-lg rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                >
                  <div className="py-1">
                    <Link
                      to="/categorias"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Categorías
                    </Link>
                    <Link
                      to="/aceites"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Aceites
                    </Link>
                    <Link
                      to="/baterias"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Baterías
                    </Link>
                    <Link
                      to="/neumaticos"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Neumáticos
                    </Link>
                    <Link
                      to="/llantas"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Llantas
                    </Link>

                    <Link
                      to="/vehiculos"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Vehículos
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/stocks"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Stock
          </Link>
          <Link
            to="/movimientos"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Movimientos
          </Link>
          <Link
            to="/almacenes"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Almacenes
          </Link>
          <Link
            to="/depositos"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Depósitos
          </Link>
          <Link
            to="/alertas"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Alertas
          </Link>
          <Link
            to="/usuarios"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Usuarios
          </Link>
        </div>

        {/* Usuario */}
        <div className="flex items-center space-x-4">
          <DarkModeToggle />

          {user && (
            <span className="text-gray-800 dark:text-gray-200 font-medium hidden sm:block">
              {user.name}
            </span>
          )}

          {/* Dropdown Usuario */}
          <Menu as="div" className="relative">
            {({ open }) => (
              <>
                <Menu.Button>
                  <img
                    className="h-10 w-10 rounded-full object-cover border-2 border-blue-500 cursor-pointer"
                    src={user?.avatar || "https://i.pravatar.cc/300"}
                    alt="avatar"
                  />
                </Menu.Button>

                <AnimatePresence>
                  {open && (
                    <Menu.Items
                      as={motion.div}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                    >
                      <div className="py-1">
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              className={`${
                                active
                                  ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                  : "text-gray-700 dark:text-gray-200"
                              } flex items-center gap-2 px-4 py-2 text-sm w-full text-left`}
                            >
                              <FaUser /> Perfil
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              className={`${
                                active
                                  ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                  : "text-gray-700 dark:text-gray-200"
                              } flex items-center gap-2 px-4 py-2 text-sm w-full text-left`}
                            >
                              <FaCog /> Configuración
                            </button>
                          )}
                        </Menu.Item>
                        <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => {
                                logout();
                                navigate("/login");
                              }}
                              className={`${
                                active
                                  ? "bg-gray-100 dark:bg-gray-700 text-red-600 dark:text-red-400"
                                  : "text-red-600 dark:text-red-400"
                              } flex items-center gap-2 px-4 py-2 text-sm w-full text-left`}
                            >
                              <FaSignOutAlt /> Logout
                            </button>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  )}
                </AnimatePresence>
              </>
            )}
          </Menu>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
