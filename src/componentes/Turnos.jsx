import "../styles/Turnos.css";

export default function TurnosManager({ turnos, setTurnos, actualTurno, setActualTurno }) {
  const generar = () => {
    const siguiente = (turnos.length > 0 ? Math.max(...turnos) : (actualTurno ?? 0)) + 1;
    setTurnos(prev => [...prev, siguiente]);
  };

  const llamar = () => {
    if (turnos.length === 0) return;
    setActualTurno(turnos[0]);
    setTurnos(prev => prev.slice(1));
  };

  const resetear = () => {
    if (!confirm("¿Reiniciar todos los turnos?")) return;
    setTurnos([]);
    setActualTurno(null);
  };

  return (
    <div className="tm-page">
      {/* Header */}
      <div className="tm-header">
        <div>
          <p className="page-sup">Gestión de cola</p>
          <h1 className="page-title">Turnos</h1>
        </div>
      </div>

      {/* Hero actual */}
      <div className="tm-hero">
        <div className="tm-actual">
          <p className="tm-actual-label">Turno en atención</p>
          <p className={`tm-actual-num ${!actualTurno ? "vacio" : ""}`}>
            {actualTurno ?? "—"}
          </p>
        </div>

        <div className="tm-divider" />

        <div className="tm-stats">
          <div className="tm-stat">
            <span className="tm-stat-val">{turnos.length}</span>
            <span className="tm-stat-label">En cola</span>
          </div>
          <div className="tm-stat">
            <span className="tm-stat-val">{turnos[0] ?? "—"}</span>
            <span className="tm-stat-label">Próximo</span>
          </div>
        </div>
      </div>

      {/* Acciones */}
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

        <button className="tm-btn danger" onClick={resetear} disabled={turnos.length === 0 && !actualTurno}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.27"/>
          </svg>
          Reiniciar cola
        </button>
      </div>

      {/* Cola visual */}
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
                  <span key={t} className={`tm-pill ${i === 0 ? "next" : ""}`}>
                    {t}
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