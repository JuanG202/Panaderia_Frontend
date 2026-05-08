import { Link, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "../styles/Navbar.css";

const NAV_BY_ROLE = {
  admin: [
    { to: "/",          label: "Dashboard",  icon: "grid" },
    { to: "/inventario",label: "Inventario", icon: "box" },
    { to: "/reportes",  label: "Reportes",   icon: "bar-chart" },
    { to: "/usuarios",  label: "Usuarios",   icon: "users" },
    { to: "/caja",      label:  "Caja",        icon: "shopping-bag" },
    { to: "/turnos",    label: "Turnos",     icon: "clock" },
    { to: "/pantalla",  label: "Pantalla",   icon: "monitor" },
  ],
  cajera: [
    { to: "/caja",     label: "Caja",    icon: "shopping-bag" },
    { to: "/pantalla", label: "Pantalla",icon: "monitor" },
  ],
  usuario: [
    { to: "/inicio",   label: "Inicio",  icon: "home" },
    { to: "/pantalla", label: "Pantalla",icon: "monitor" },
  ],
};

const ICONS = {
  grid: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  box: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
  "bar-chart": <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  users: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  clock: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  monitor: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  "shopping-bag": <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
  home: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
};

const ROL_BADGE = { admin: "Administrador", cajera: "Cajera", usuario: "Cliente" };

export default function Navbar() {
  const location = useLocation();
  const { currentUser, logout } = useAuth();
  const links = NAV_BY_ROLE[currentUser?.rol] ?? [];

  return (
    <nav className="navbar">
      <span className="navbar-brand">🥐 Panadería PANSOTE</span>
      <ul className="navbar-links">
        {links.map(({ to, label, icon }) => (
          <li key={to}>
            <Link to={to} className={`nav-link ${location.pathname === to ? "active" : ""}`}>
              {ICONS[icon]}{label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="navbar-spacer" />
      {currentUser && (
        <div className="navbar-user">
          <div className="navbar-user-info">
            <span className="navbar-user-name">{currentUser.nombre}</span>
            <span className={`navbar-user-rol`}>{ROL_BADGE[currentUser.rol]}</span>
          </div>
          <button className="navbar-logout" onClick={logout} title="Cerrar sesión">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      )}
    </nav>
  );
}