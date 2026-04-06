import "../styles/Reportes.css";
import "../styles/GestionInventario.css";

const fmt = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

export default function Reportes({ ventas, productos }) {
  // Totales
  const totalIngresos = ventas.reduce((a, v) => a + v.total, 0);
  const avgVenta      = ventas.length ? totalIngresos / ventas.length : 0;

  // Ventas por producto
  const byProducto = {};
  ventas.forEach(v =>
    v.items.forEach(i => {
      if (!byProducto[i.producto]) byProducto[i.producto] = { unidades: 0, ingresos: 0 };
      byProducto[i.producto].unidades++;
      byProducto[i.producto].ingresos += i.precio;
    })
  );
  const prodRows = Object.entries(byProducto)
    .sort((a, b) => b[1].ingresos - a[1].ingresos);
  const maxIngresos = Math.max(...prodRows.map(r => r[1].ingresos), 1);

  // Ventas por cajera
  const byCajera = {};
  ventas.forEach(v => {
    if (!byCajera[v.cajera]) byCajera[v.cajera] = { ventas: 0, ingresos: 0 };
    byCajera[v.cajera].ventas++;
    byCajera[v.cajera].ingresos += v.total;
  });

  // Últimas 10 ventas
  const ultimas = [...ventas].reverse().slice(0, 10);

  return (
    <div className="rep-page">
      {/* Header */}
      <div className="rep-header">
        <div>
          <p className="page-sup">Administración</p>
          <h1 className="page-title">Informes</h1>
        </div>
        <span className="rep-total-badge">{fmt(totalIngresos)} total acumulado</span>
      </div>

      {/* KPIs */}
      <div className="rep-kpis">
        {[
          { label: "Total ventas",    value: ventas.length,    sub: "transacciones" },
          { label: "Ingresos totales",value: fmt(totalIngresos),sub: "acumulados", gold: true },
          { label: "Ticket promedio", value: fmt(avgVenta),    sub: "por venta" },
          { label: "Productos activos",value: productos.length, sub: "en catálogo" },
        ].map(({ label, value, sub, gold }) => (
          <div className="rep-kpi" key={label}>
            <p className="kpi-label">{label}</p>
            <p className={`kpi-value ${gold ? "gold" : ""}`}>{value}</p>
            <p className="kpi-sub">{sub}</p>
          </div>
        ))}
      </div>

      <div className="rep-grid">
        {/* Ventas por producto (bar chart CSS) */}
        <div className="rep-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              Ingresos por producto
            </h2>
          </div>
          <div className="rep-chart">
            {prodRows.length === 0
              ? <p className="empty-state">Sin datos de ventas</p>
              : prodRows.map(([nombre, data]) => (
                <div className="chart-row" key={nombre}>
                  <span className="chart-label">{nombre}</span>
                  <div className="chart-bar-wrap">
                    <div
                      className="chart-bar"
                      style={{ width: `${(data.ingresos / maxIngresos) * 100}%` }}
                    />
                  </div>
                  <span className="chart-value">{fmt(data.ingresos)}</span>
                </div>
              ))
            }
          </div>
        </div>

        {/* Por cajera */}
        <div className="rep-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
              Ventas por cajera
            </h2>
          </div>
          <div className="rep-chart">
            {Object.entries(byCajera).length === 0
              ? <p className="empty-state">Sin datos</p>
              : Object.entries(byCajera).map(([nombre, data]) => (
                <div className="cajera-row" key={nombre}>
                  <div className="cajera-avatar">{nombre[0]}</div>
                  <div className="cajera-info">
                    <span className="cajera-nombre">{nombre}</span>
                    <span className="cajera-sub">{data.ventas} venta{data.ventas !== 1 ? "s" : ""}</span>
                  </div>
                  <span className="cajera-total">{fmt(data.ingresos)}</span>
                </div>
              ))
            }
          </div>
        </div>
      </div>

      {/* Historial de ventas */}
      <div className="rep-card" style={{ marginTop: "1.5rem" }}>
        <div className="adm-card-head">
          <h2 className="adm-card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Últimas ventas
          </h2>
          <span className="adm-badge">{ultimas.length} registros</span>
        </div>
        <div className="inv-table-wrap" style={{ borderRadius: 0, border: "none", boxShadow: "none" }}>
          {ultimas.length === 0
            ? <p className="empty-state" style={{ padding: "2rem" }}>Sin ventas registradas</p>
            : <table className="inv-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Cajera</th>
                    <th>Productos</th>
                    <th>Total</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {ultimas.map((v, i) => (
                    <tr key={v.id}>
                      <td style={{ color: "var(--text-muted)", fontWeight: 600 }}>#{ventas.length - i}</td>
                      <td>{v.cajera}</td>
                      <td style={{ color: "var(--text-secondary)" }}>
                        {v.items.map(i => i.producto).join(", ")}
                      </td>
                      <td className="price-cell">{fmt(v.total)}</td>
                      <td style={{ color: "var(--text-muted)", fontSize: ".8rem" }}>
                        {new Date(v.fecha).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          }
        </div>
      </div>
    </div>
  );
}