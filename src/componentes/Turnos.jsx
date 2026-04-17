import "../styles/Turnos.css";

const PANADERIA = "Pansote";

const fmt = (n) => `PS${String(n).padStart(2, "0")}`;

function imprimirTicket(numero) {
  const label = fmt(numero);
  const ahora = new Date().toLocaleString("es-CO", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  const win = window.open("", "_blank", "width=300,height=400");
  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <title>Turno ${label}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Courier New', monospace; width: 72mm; padding: 6mm 8mm 10mm; text-align: center; color: #111; }
    .sep { border: none; border-top: 1px dashed #aaa; margin: 6px 0; }
    .negocio { font-size: 15px; font-weight: bold; letter-spacing: .04em; text-transform: uppercase; margin-bottom: 2px; }
    .sub { font-size: 10px; color: #2b2b2b; margin-bottom: 4px; }
    .etiqueta { font-size: 11px; color: #2b2b2b; margin: 10px 0 4px; letter-spacing: .1em; text-transform: uppercase; }
    .numero { font-size: 64px; font-weight: 900; letter-spacing: .05em; line-height: 1; margin: 4px 0 8px; }
    .fecha { font-size: 10px; color: #2b2b2b; margin-top: 8px; }
    .pie { font-size: 10px; color: #2b2b2b; margin-top: 10px; }
    @media print { body { width: 100%; } @page { size: 72mm auto; margin: 0; } }
  </style>
</head>
<body>
  <p class="negocio">${PANADERIA}</p>
  <p class="sub">Turno de atención</p>
  <hr class="sep"/>
  <p class="etiqueta">Su número es</p>
  <p class="numero">${label}</p>
  <hr class="sep"/>
  <p class="fecha">${ahora}</p>
  <p class="pie">¡Gracias por su preferencia!</p>
  <script>window.onload = () => { window.print(); window.onafterprint = () => window.close(); }<\/script>
</body>
</html>`);
  win.document.close();
}

export default function TurnosManager({ turnos, setTurnos, actualTurno, setActualTurno }) {

  const generar = () => {
    const siguiente = (turnos.length > 0 ? Math.max(...turnos) : (actualTurno ?? 0)) + 1;
    setTurnos((prev) => [...prev, siguiente]);
    // Sin impresión automática
  };

  const llamar = () => {
    if (turnos.length === 0) return;
    setActualTurno(turnos[0]);
    setTurnos((prev) => prev.slice(1));
  };

  const resetear = () => {
    if (!confirm("¿Reiniciar todos los turnos?")) return;
    setTurnos([]);
    setActualTurno(null);
  };

  return (
    <div className="tm-page">
      <div className="tm-header">
        <div>
          <p className="page-sup">Gestión de cola</p>
          <h1 className="page-title">Turnos</h1>
        </div>
      </div>

      <div className="tm-hero">
        <div className="tm-actual">
          <p className="tm-actual-label">Turno en atención</p>
          <p className={`tm-actual-num ${!actualTurno ? "vacio" : ""}`}>
            {actualTurno ? fmt(actualTurno) : "—"}
          </p>
        </div>

        <div className="tm-divider" />

        <div className="tm-stats">
          <div className="tm-stat">
            <span className="tm-stat-val">{turnos.length}</span>
            <span className="tm-stat-label">En cola</span>
          </div>
          <div className="tm-stat">
            <span className="tm-stat-val">{turnos[0] ? fmt(turnos[0]) : "—"}</span>
            <span className="tm-stat-label">Próximo</span>
          </div>
        </div>
      </div>

      <div className="tm-actions">
        <button className="tm-btn primary" onClick={generar}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Generar turno
        </button>

        <button className="tm-btn secondary" onClick={llamar} disabled={turnos.length === 0}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
          Llamar siguiente
        </button>

        <button
          className="tm-btn secondary"
          onClick={() => actualTurno && imprimirTicket(actualTurno)}
          disabled={!actualTurno}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"/>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
            <rect x="6" y="14" width="12" height="8"/>
          </svg>
          Reimprimir turno actual
        </button>

        <button className="tm-btn danger" onClick={resetear} disabled={turnos.length === 0 && !actualTurno}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.27"/>
          </svg>
          Reiniciar cola
        </button>
      </div>

      <div className="tm-cola-card">
        <div className="tm-cola-head">
          <h2 className="tm-cola-title">Cola de espera</h2>
          <span className="tm-badge">{turnos.length} pendientes</span>
        </div>
        <div className="tm-cola-body">
          {turnos.length === 0
            ? <p className="tm-empty">No hay turnos en cola</p>
            : <div className="tm-pills">
                {turnos.map((t, i) => (
                  <span
                    key={t}
                    className={`tm-pill ${i === 0 ? "next" : ""}`}
                    onClick={() => imprimirTicket(t)}
                    title={`Imprimir turno ${fmt(t)}`}
                  >
                    {fmt(t)}
                    {i === 0 && <span className="tm-pill-label">próximo</span>}
                  </span>
                ))}
              </div>
          }
        </div>
      </div>
    </div>
  );
}