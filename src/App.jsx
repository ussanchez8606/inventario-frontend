import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { Toaster } from "react-hot-toast"; // Toaster Importado
import AuthContext from "./context/AuthContext";
import Navbar from "./layouts/Navbar";
import Dashboard from "./pages/Dashboard";
import LoginPage from "./pages/LoginPage";
import AlmacenesPage from "./pages/AlmacenesPage";
import DepositosPage from "./pages/DepositoPage";
import CategoriaPage from "./pages/CategoriaPage";
import AceitePage from "./pages/AceitePage";
import BateriaPage from "./pages/BateriaPage";
import LlantaPage from "./pages/LlantaPage";
import NeumaticoPage from "./pages/NeumaticoPage";
import VehiculoPage from "./pages/VehiculoPage";
import StocksPage from "./pages/StockPage";

function App() {
  const { token } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1f2937", // gris oscuro
            color: "#fff", // texto blanco
            borderRadius: "8px",
            padding: "12px 16px",
          },
          success: {
            style: {
              background: "#10b981", // verde success
              color: "#fff",
            },
          },
          error: {
            style: {
              background: "#ef4444", // rojo error
              color: "#fff",
            },
          },
        }}
      />
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        {token && <Navbar />}
        <div className="pt-20 px-4">
          <Routes>
            <Route
              path="/"
              element={
                token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/login"
              element={token ? <Navigate to="/dashboard" /> : <LoginPage />}
            />
            <Route
              path="/dashboard"
              element={token ? <Dashboard /> : <Navigate to="/login" />}
            />
            <Route
              path="/almacenes"
              element={token ? <AlmacenesPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/depositos"
              element={token ? <DepositosPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/categorias"
              element={token ? <CategoriaPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/aceites"
              element={token ? <AceitePage /> : <Navigate to="/login" />}
            />
            <Route
              path="/baterias"
              element={token ? <BateriaPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/llantas"
              element={token ? <LlantaPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/neumaticos"
              element={token ? <NeumaticoPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/vehiculos"
              element={token ? <VehiculoPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/stocks"
              element={token ? <StocksPage /> : <Navigate to="/login" />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
