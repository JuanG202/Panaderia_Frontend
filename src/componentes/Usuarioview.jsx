import { useState } from "react";
import "../styles/UsuarioView.css";

const fmt = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

export default function UsuarioView({ productos, actualTurno, turnos, setTurnos }) {
  const [miTurno, setMiTurno] = useState(null);
  const [filter,  setFilter]  = useState("Todos");

  const pedirTurno = () => {
    const num = (turnos.length > 0 ? Math.max(...turnos) : (actualTurno ?? 0)) + 1;
    setTurnos(prev => [...prev, num]);
    setMiTurno(num);
  };

  const categorias = ["Todos", ...new Set(productos.map(p => p.categoria))];
  const prodFiltrados = filter === "Todos"
    ? productos
    : productos.filter(p => p.categoria === filter);

  const posicion = miTurno ? turnos.indexOf(miTurno) + 1 : null;

  return (
    <div className="usuario-page">

      {/* ── Turno hero ── */}
      <div className="turno-hero">
        <div className="turno-actual-card">
          <p className="turno-hero-sup">Turno en atención</p>
          <p className={`turno-hero-num ${!actualTurno ? "vacio" : ""}`}>
            {actualTurno || "—"}
          </p>
          <p className="turno-hero-sub">{turnos.length} personas en espera</p>
        </div>

        <div className="mi-turno-card">
          {miTurno ? (
            <>
              <p className="mt-sup">Tu turno</p>
              <p className="mt-num">{miTurno}</p>
              <p className="mt-sub">
                {posicion !== null && posicion > 0
                  ? `Posición #${posicion} en la cola`
                  : "¡Es tu turno!"}
              </p>
            </>
          ) : (
            <>
              <p className="mt-sup">¿Necesitas turno?</p>
              <p className="mt-hint">Saca un número para ser atendido en caja</p>
              <button className="pedir-turno-btn" onClick={pedirTurno}>
                Pedir turno
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Menú de productos ── */}
      <div className="menu-section">
        <div className="menu-header">
          <h2 className="menu-title">Nuestros productos</h2>
          <div className="menu-filters">
            {categorias.map(c => (
              <button
                key={c}
                className={`filter-btn ${filter === c ? "active" : ""}`}
                onClick={() => setFilter(c)}
              >{c}</button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {prodFiltrados.map(p => (
            <div className="menu-card" key={p.id}>
              <span className="menu-emoji">{p.emoji}</span>
              <div className="menu-info">
                <span className="menu-nombre">{p.nombre}</span>
                <span className="menu-cat">{p.categoria}</span>
              </div>
              <div className="menu-right">
                <span className="menu-precio">{fmt(p.precio)}</span>
                <span className={`menu-disp ${p.stock === 0 ? "no-disp" : ""}`}>
                  {p.stock === 0 ? "Agotado" : "Disponible"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}