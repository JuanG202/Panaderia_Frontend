import "../styles/TurnoPantalla.css";

export default function TurnoPantalla({ actual }) {
  return (
    <div className="pantalla-wrap">
      <div className="pantalla-deco pantalla-deco-1" />
      <div className="pantalla-deco pantalla-deco-2" />
      <div className="pantalla-brand">
        <p className="pantalla-brand-name">🥐 Panadería Artesanal</p>
      </div>
      <div className="pantalla-content">
        <p className="pantalla-etiqueta">Turno en atención</p>
        <p key={actual} className={`pantalla-numero ${!actual ? "vacio" : ""}`}>
          {actual || "—"}
        </p>
        <div className="pantalla-linea" />
        <p className="pantalla-sub">
          {actual ? "Por favor acércate a caja" : "Esperando turno"}
        </p>
      </div>
      <p className="pantalla-footer">Sistema de atención al cliente</p>
    </div>
  );
}