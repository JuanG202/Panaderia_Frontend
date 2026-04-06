import "../styles/Admin.css";

const fmt = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

export default function AdminDashboard({ productos, turnos, ventas, usuarios }) {
  const totalStock    = productos.reduce((a, p) => a + p.stock, 0);
  const agotados      = productos.filter(p => p.stock === 0).length;
  const totalVentas   = ventas.reduce((a, v) => a + v.total, 0);
  const ventasHoy     = ventas.filter(v => new Date(v.fecha).toDateString() === new Date().toDateString());
  const ingresoHoy    = ventasHoy.reduce((a, v) => a + v.total, 0);
  const maxStock      = Math.max(...productos.map(p => p.stock), 1);

  // Top 3 productos más vendidos
  const vendidosPorProd = {};
  ventas.forEach(v => v.items.forEach(i => {
    vendidosPorProd[i.producto] = (vendidosPorProd[i.producto] || 0) + 1;
  }));
  const topProductos = Object.entries(vendidosPorProd)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const today = new Date().toLocaleDateString("es-CO", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="adm-page">
      {/* Header */}
      <div className="adm-header">
        <div>
          <p className="adm-sup">Panel de control</p>
          <h1 className="adm-title">Dashboard</h1>
        </div>
        <span className="adm-date">{today}</span>
      </div>

      {/* KPIs */}
      <div className="adm-kpis">
        {[
          { label: "Ingresos hoy",   value: fmt(ingresoHoy),    sub: `${ventasHoy.length} transacciones`, gold: true },
          { label: "Total acumulado",value: fmt(totalVentas),   sub: `${ventas.length} ventas totales` },
          { label: "Productos",      value: productos.length,   sub: `${agotados} agotados` },
          { label: "Unidades stock", value: totalStock,         sub: "disponibles" },
          { label: "Turnos en cola", value: turnos.length,      sub: "pendientes", gold: true },
          { label: "Usuarios",       value: usuarios.length,    sub: `${usuarios.filter(u=>u.rol==="cajera").length} cajeras` },
        ].map(({ label, value, sub, gold }) => (
          <div className="kpi-card" key={label}>
            <p className="kpi-label">{label}</p>
            <p className={`kpi-value ${gold ? "gold" : ""}`}>{value}</p>
            <p className="kpi-sub">{sub}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="adm-grid">

        {/* Inventario */}
        <div className="adm-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              Inventario
            </h2>
            <span className="adm-badge">{productos.length} productos</span>
          </div>
          <div className="adm-card-body">
            {productos.map(p => (
              <div className="inv-row" key={p.id}>
                <span className="inv-emoji">{p.emoji}</span>
                <span className="inv-name">{p.nombre}</span>
                <div className="inv-stock">
                  <div className="stock-bar-wrap">
                    <div className="stock-bar" style={{ width: `${Math.min((p.stock/maxStock)*100, 100)}%` }} />
                  </div>
                  <span className={`stock-num ${p.stock === 0 ? "low" : p.stock < 5 ? "warn" : ""}`}>{p.stock}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top ventas */}
        <div className="adm-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              Más vendidos
            </h2>
            <span className="adm-badge">Top productos</span>
          </div>
          <div className="adm-card-body">
            {topProductos.length === 0 ? (
              <p className="empty-state">Sin ventas registradas aún</p>
            ) : (
              topProductos.map(([nombre, cant], i) => (
                <div className="top-row" key={nombre}>
                  <span className="top-rank">#{i + 1}</span>
                  <span className="top-name">{nombre}</span>
                  <span className="top-count">{cant} uds.</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Usuarios */}
        <div className="adm-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              Usuarios
            </h2>
            <span className="adm-badge">{usuarios.length} registrados</span>
          </div>
          <div className="adm-card-body">
            {usuarios.map(u => (
              <div className="usr-row" key={u.id}>
                <div className="usr-avatar">{u.nombre[0]}</div>
                <div className="usr-info">
                  <span className="usr-name">{u.nombre}</span>
                  <span className="usr-email">{u.email}</span>
                </div>
                <span className={`usr-rol rol-${u.rol}`}>{u.rol}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Turnos */}
        <div className="adm-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              Cola de turnos
            </h2>
            <span className="adm-badge">{turnos.length} en espera</span>
          </div>
          <div className="adm-card-body" style={{ padding: "1.25rem 1.5rem" }}>
            {turnos.length === 0
              ? <p className="empty-state">No hay turnos en cola</p>
              : <div className="turns-pills">
                  {turnos.map((t, i) => (
                    <span key={t} className={`turn-pill ${i === 0 ? "first" : ""}`}>{t}</span>
                  ))}
                </div>
            }
          </div>
        </div>

      </div>
    </div>
  );
}