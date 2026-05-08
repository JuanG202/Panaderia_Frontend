import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { AuthProvider, useAuth } from "./componentes/AuthContext";
import Navbar from "./componentes/Navbar";
import Login from "./componentes/Login";
import AdminDashboard from "./componentes/Admin";
import GestionInventario from "./componentes/Gestioninventario";
import Reportes from "./componentes/Reportes";
import GestionUsuarios from "./componentes/Gestionusuarios";
import CajeraView from "./componentes/Caja";
import UsuarioView from "./componentes/Usuarioview";
import TurnosManager from "./componentes/Turnos";
import TurnoPantalla from "./componentes/TurnoPantalla";
import "./styles/Theme.css";

// ── Datos iniciales ──────────────────────────────────────────
const initialProductos = [
  { id: 1, nombre: "Pan Blanco",   emoji: "🍞", precio: 1000, stock: 50, categoria: "Pan" },
  { id: 2, nombre: "Café",         emoji: "☕", precio: 2000, stock: 30, categoria: "Bebida" },
  { id: 3, nombre: "Pastel",       emoji: "🎂", precio: 3000, stock: 15, categoria: "Pastelería" },
  { id: 4, nombre: "Croissant",    emoji: "🥐", precio: 2500, stock: 20, categoria: "Pan" },
  { id: 5, nombre: "Jugo Natural", emoji: "🧃", precio: 2000, stock: 25, categoria: "Bebida" },
];

const initialUsuarios = [
  { id: 1, nombre: "Administrador", email: "admin@panaderia.com",   password: "admin123",   rol: "admin"   },
  { id: 2, nombre: "María García",  email: "cajera@panaderia.com",  password: "cajera123",  rol: "cajera"  },
  { id: 3, nombre: "Juan López",    email: "usuario@panaderia.com", password: "usuario123", rol: "usuario" },
];

// ── Guarda de ruta por rol ────────────────────────────────────
function RolGuard({ roles, children }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (!roles.includes(currentUser.rol)) return <Navigate to="/" replace />;
  return children;
}

// ── Rutas internas (ya con sesión) ───────────────────────────
function AppRoutes({ productos, setProductos, turnos, setTurnos,
  actualTurno, setActualTurno, ventas, setVentas, usuarios, setUsuarios }) {

  const { currentUser } = useAuth();

  // Sin sesión solo muestra login o pantalla pública
  if (!currentUser) {
    return (
      <Routes>
        <Route path="/pantalla" element={<TurnoPantalla actual={actualTurno} />} />
        <Route path="*"         element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-main">
        <Routes>

          {/* Pantalla pública — siempre accesible */}
          <Route path="/pantalla" element={<TurnoPantalla actual={actualTurno} />} />

          {/* ── RUTAS ADMIN ── */}
          <Route path="/" element={
            <RolGuard roles={["admin"]}>
              <AdminDashboard productos={productos} turnos={turnos} ventas={ventas} usuarios={usuarios} />
            </RolGuard>
          } />
          <Route path="/inventario" element={
            <RolGuard roles={["admin"]}>
              <GestionInventario productos={productos} setProductos={setProductos} />
            </RolGuard>
          } />
          <Route path="/reportes" element={
            <RolGuard roles={["admin"]}>
              <Reportes ventas={ventas} productos={productos} />
            </RolGuard>
          } />
          <Route path="/usuarios" element={
            <RolGuard roles={["admin"]}>
              <GestionUsuarios usuarios={usuarios} setUsuarios={setUsuarios} />
            </RolGuard>
          } />

            <Route path="/caja" element={
            <RolGuard roles={["admin"]}>
              <CajeraView
                productos={productos} setProductos={setProductos}
                ventas={ventas} setVentas={setVentas}
                turnos={turnos} setTurnos={setTurnos}
                actualTurno={actualTurno} setActualTurno={setActualTurno}
              />
            </RolGuard>
          } />
          
          <Route path="/turnos" element={
            <RolGuard roles={["admin"]}>
              <TurnosManager turnos={turnos} setTurnos={setTurnos}
                actualTurno={actualTurno} setActualTurno={setActualTurno} />
            </RolGuard>
          } />

          {/* ── RUTAS CAJERA ── */}
          <Route path="/caja" element={
            <RolGuard roles={["cajera"]}>
              <CajeraView
                productos={productos} setProductos={setProductos}
                ventas={ventas} setVentas={setVentas}
                turnos={turnos} setTurnos={setTurnos}
                actualTurno={actualTurno} setActualTurno={setActualTurno}
              />
            </RolGuard>
          } />

          {/* ── RUTAS USUARIO ── */}
          <Route path="/inicio" element={
            <RolGuard roles={["usuario"]}>
              <UsuarioView
                productos={productos} actualTurno={actualTurno}
                turnos={turnos} setTurnos={setTurnos}
              />
            </RolGuard>
          } />

          {/* Redirect "/" según rol */}
          <Route path="/" element={<RolRedirect />} />

          {/* Cualquier ruta desconocida → redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </main>
    </div>
  );
}

// Redirige "/" al home correcto según el rol
function RolRedirect() {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.rol === "admin")   return <Navigate to="/"       replace />;
  if (currentUser.rol === "cajera")  return <Navigate to="/caja"   replace />;
  if (currentUser.rol === "usuario") return <Navigate to="/inicio" replace />;
  return <Navigate to="/login" replace />;
}

// ── App raíz ─────────────────────────────────────────────────
export default function App() {
  const [productos,   setProductos]   = useState(initialProductos);
  const [turnos,      setTurnos]      = useState([]);
  const [actualTurno, setActualTurno] = useState(null);
  const [ventas,      setVentas]      = useState([]);
  const [usuarios,    setUsuarios]    = useState(initialUsuarios);

  return (
    <BrowserRouter>
      <AuthProvider usuarios={usuarios}>
        <AppRoutes
          productos={productos}     setProductos={setProductos}
          turnos={turnos}           setTurnos={setTurnos}
          actualTurno={actualTurno} setActualTurno={setActualTurno}
          ventas={ventas}           setVentas={setVentas}
          usuarios={usuarios}       setUsuarios={setUsuarios}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}