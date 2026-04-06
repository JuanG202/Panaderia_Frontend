import { useState } from "react";
import { useAuth } from "./AuthContext";
import TurnosManager from "./Turnos";
import "../styles/Caja.css";

const fmt = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
 
export default function CajeraView({
  productos, setProductos,
  ventas, setVentas,
  turnos, setTurnos, actualTurno, setActualTurno,
}) {
  const { currentUser } = useAuth();
  const [tab,         setTab]         = useState("caja");
  const [ticket,      setTicket]      = useState([]);
  const [confirmar,   setConfirmar]   = useState(false);
 
  const agregar = (p) => {
    const prod = productos.find(x => x.id === p.id);
    if (!prod || prod.stock <= 0) return;
    setTicket(prev => {
      const idx = prev.findIndex(i => i.id === p.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { id: p.id, nombre: p.nombre, emoji: p.emoji, precio: p.precio, qty: 1 }];
    });
    setProductos(prev => prev.map(x => x.id === p.id ? { ...x, stock: x.stock - 1 } : x));
  };
 
  const quitar = (id) => {
    const item = ticket.find(i => i.id === id);
    if (!item) return;
    if (item.qty > 1) {
      setTicket(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i));
    } else {
      setTicket(prev => prev.filter(i => i.id !== id));
    }
    setProductos(prev => prev.map(x => x.id === id ? { ...x, stock: x.stock + 1 } : x));
  };
 
  const total = ticket.reduce((a, i) => a + i.precio * i.qty, 0);
 
  const cobrar = () => {
    if (ticket.length === 0) return;
    setConfirmar(true); // abre el modal de confirmación
  };
 
  const confirmarVenta = () => {
    const venta = {
      id: Date.now(),
      items: ticket.flatMap(i => Array(i.qty).fill({ producto: i.nombre, precio: i.precio })),
      total,
      cajera: currentUser.nombre,
      fecha: new Date().toISOString(),
    };
    setVentas(prev => [...prev, venta]);
    setTicket([]);
    setConfirmar(false);
  };
 
  // Ventas del día de esta cajera
  const hoy = new Date().toDateString();
  const misVentas = ventas.filter(
    v => v.cajera === currentUser.nombre && new Date(v.fecha).toDateString() === hoy
  );
  const misIngresos = misVentas.reduce((a, v) => a + v.total, 0);
 
  const TABS = [
    { id: "caja",   label: "Caja",       icon: "🛒" },
    { id: "ventas", label: "Mis ventas", icon: "📋" },
    { id: "turnos", label: "Turnos",     icon: "🔢" },
  ];
 
  // ── Renderiza el tab activo ──────────────────────────────────
  const renderTab = () => {
    if (tab === "ventas") {
      return (
        <div className="ventas-wrap">
          <div className="ventas-kpis">
            <div className="v-kpi">
              <p className="kpi-label">Ventas hoy</p>
              <p className="kpi-value">{misVentas.length}</p>
            </div>
            <div className="v-kpi">
              <p className="kpi-label">Ingresos hoy</p>
              <p className="kpi-value gold">{fmt(misIngresos)}</p>
            </div>
            <div className="v-kpi">
              <p className="kpi-label">Ticket promedio</p>
              <p className="kpi-value">{fmt(misVentas.length ? misIngresos / misVentas.length : 0)}</p>
            </div>
          </div>
 
          {misVentas.length === 0 ? (
            <p className="empty-ventas">No has registrado ventas hoy</p>
          ) : (
            <div className="ventas-list">
              {[...misVentas].reverse().map((v, i) => (
                <div className="venta-card" key={v.id}>
                  <div className="venta-num">#{misVentas.length - i}</div>
                  <div className="venta-info">
                    <span className="venta-items">{v.items.map(x => x.producto).join(" · ")}</span>
                    <span className="venta-hora">
                      {new Date(v.fecha).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <span className="venta-total">{fmt(v.total)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
 
    if (tab === "turnos") {
      return (
        <TurnosManager
          turnos={turnos}
          setTurnos={setTurnos}
          actualTurno={actualTurno}
          setActualTurno={setActualTurno}
        />
      );
    }
 
    // tab === "caja" (default)
    return (
      <div className="caja-layout">
        {/* Catálogo */}
        <div className="productos-panel">
          <p className="panel-label">Catálogo</p>
          <div className="productos-grid">
            {productos.map(p => (
              <button
                key={p.id}
                className="producto-btn"
                onClick={() => agregar(p)}
                disabled={p.stock <= 0}
              >
                <span className="producto-emoji">{p.emoji}</span>
                <span className="producto-nombre">{p.nombre}</span>
                <span className="producto-precio">{fmt(p.precio)}</span>
                <span className={`producto-stock${p.stock === 0 ? " agotado" : ""}`}>
                  {p.stock === 0 ? "Agotado" : `${p.stock} uds`}
                </span>
              </button>
            ))}
          </div>
        </div>
 
        {/* Recibo */}
        <div className="recibo-panel">
          <p className="panel-label">Ticket</p>
 
          <div className="recibo-items">
            {ticket.length === 0 ? (
              <div className="recibo-empty">
                <span className="recibo-empty-icon">🧾</span>
                <span>Agrega productos</span>
              </div>
            ) : (
              ticket.map(i => (
                <div className="recibo-row" key={i.id}>
                  <span className="recibo-emoji">{i.emoji}</span>
                  <div className="recibo-info">
                    <span className="recibo-row-name">{i.nombre}</span>
                    <span className="recibo-row-unit">{fmt(i.precio)} c/u</span>
                  </div>
                  <div className="recibo-qty-ctrl">
                    <button className="qty-btn" onClick={() => quitar(i.id)}>−</button>
                    <span className="qty-num">{i.qty}</span>
                    <button className="qty-btn" onClick={() => agregar(productos.find(p => p.id === i.id) || i)}>+</button>
                  </div>
                  <span className="recibo-row-price">{fmt(i.precio * i.qty)}</span>
                </div>
              ))
            )}
          </div>
 
          <div className="recibo-divider" />
          <div className="recibo-total-row">
            <span className="recibo-total-label">Total</span>
            <span className="recibo-total-value">{fmt(total)}</span>
          </div>
          <button
            className="cobrar-btn"
            onClick={cobrar}
            disabled={ticket.length === 0}
          >
            {ticket.length > 0 ? `Cobrar — ${fmt(total)}` : "Cobrar"}
          </button>
        </div>
      </div>
    );
  };
 
  return (
    <div className="cajera-page">
      {/* Tab bar */}
      <div className="cajera-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`cajera-tab${tab === t.id ? " active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            <span>{t.icon}</span> {t.label}
          </button>
        ))}
        <div className="cajera-tabs-meta">
          <span className="cajera-greeting">Hola, {currentUser.nombre.split(" ")[0]}</span>
          <span className="cajera-hoy">{fmt(misIngresos)} hoy</span>
        </div>
      </div>
 
      {/* Contenido del tab activo */}
      {renderTab()}
 
      {/* ── Modal de confirmación de venta ── */}
      {confirmar && (
        <div className="confirm-overlay" onClick={() => setConfirmar(false)}>
          <div className="confirm-modal" onClick={e => e.stopPropagation()}>
 
            <div className="confirm-head">
              <span className="confirm-icon">🧾</span>
              <h2 className="confirm-title">Confirmar venta</h2>
              <p className="confirm-sub">Revisa el resumen antes de cobrar</p>
            </div>
 
            <div className="confirm-items">
              {ticket.map(i => (
                <div className="confirm-row" key={i.id}>
                  <span className="confirm-emoji">{i.emoji}</span>
                  <span className="confirm-nombre">{i.nombre}</span>
                  <span className="confirm-qty">x{i.qty}</span>
                  <span className="confirm-precio">{fmt(i.precio * i.qty)}</span>
                </div>
              ))}
            </div>
 
            <div className="confirm-total-row">
              <span className="confirm-total-label">Total a cobrar</span>
              <span className="confirm-total-value">{fmt(total)}</span>
            </div>
 
            <div className="confirm-actions">
              <button className="confirm-btn-no" onClick={() => setConfirmar(false)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                Cancelar
              </button>
              <button className="confirm-btn-si" onClick={confirmarVenta}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Sí, cobrar
              </button>
            </div>
 
          </div>
        </div>
      )}
    </div>
  );
}