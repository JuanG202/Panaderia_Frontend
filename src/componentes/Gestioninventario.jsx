import { useState } from "react";
import "../styles/Gestioninventario.css";

const CATEGORIAS = ["Pan", "Bebida", "Pastelería", "Otro"];
const EMOJIS = ["🍞","🥐","🥖","🧁","🎂","🍰","☕","🧃","🥤","🍪","🥨","🫓"];

// ── Formato precio colombiano inline ─────────────────────────
const fmtInput = (val) => {
  const digits = String(val ?? "").replace(/\D/g, "");
  if (!digits) return "";
  return parseInt(digits, 10).toLocaleString("es-CO");
};
const parsePrice = (display) => {
  const n = parseInt(String(display).replace(/\D/g, ""), 10);
  return isNaN(n) ? "" : n;
};

const fmt = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

const emptyForm = { nombre: "", emoji: "🍞", precioDisplay: "", precio: "", stock: "", categoria: "Pan" };

export default function GestionInventario({ productos, setProductos }) {
  const [form,      setForm]      = useState(emptyForm);
  const [editId,    setEditId]    = useState(null);
  const [showForm,  setShowForm]  = useState(false);
  const [search,    setSearch]    = useState("");
  const [stockEdit, setStockEdit] = useState({});

  const filtered = productos.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    p.categoria.toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => { setForm(emptyForm); setEditId(null); setShowForm(true); };
  const openEdit = (p) => {
    setForm({
      nombre: p.nombre, emoji: p.emoji,
      precioDisplay: fmtInput(p.precio), precio: p.precio,
      stock: p.stock, categoria: p.categoria,
    });
    setEditId(p.id);
    setShowForm(true);
  };

  const handlePrecioChange = (e) => {
    const raw = parsePrice(e.target.value);
    setForm(f => ({ ...f, precioDisplay: fmtInput(e.target.value), precio: raw }));
  };

  const save = () => {
    if (!form.nombre.trim() || !form.precio || form.stock === "") return;
    if (editId) {
      setProductos(prev => prev.map(p =>
        p.id === editId
          ? { ...p, nombre: form.nombre, emoji: form.emoji, precio: form.precio, stock: +form.stock, categoria: form.categoria }
          : p
      ));
    } else {
      setProductos(prev => [...prev, {
        id: Date.now(), nombre: form.nombre, emoji: form.emoji,
        precio: form.precio, stock: +form.stock, categoria: form.categoria,
      }]);
    }
    setShowForm(false);
  };

  const remove = (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    setProductos(prev => prev.filter(p => p.id !== id));
  };

  const updateStock = (id) => {
    const val = parseInt(stockEdit[id]);
    if (isNaN(val) || val < 0) return;
    setProductos(prev => prev.map(p => p.id === id ? { ...p, stock: val } : p));
    setStockEdit(prev => { const n = { ...prev }; delete n[id]; return n; });
  };

  return (
    <div className="inv-page">
      {/* Header */}
      <div className="inv-header">
        <div>
          <p className="page-sup">Administración</p>
          <h1 className="page-title">Inventario</h1>
        </div>
        <div className="inv-header-actions">
          <div className="search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input className="search-input" placeholder="Buscar producto…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={openNew}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Nuevo producto
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div className="inv-table-wrap">
        <table className="inv-table">
          <thead>
            <tr>
              <th>Producto</th><th>Categoría</th><th>Precio</th>
              <th>Stock</th><th>Ajustar stock</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="prod-cell">
                    <span className="prod-emoji">{p.emoji}</span>
                    <span className="prod-nombre">{p.nombre}</span>
                  </div>
                </td>
                <td><span className="cat-tag">{p.categoria}</span></td>
                <td className="price-cell">{fmt(p.precio)}</td>
                <td>
                  <span className={`stock-badge ${p.stock === 0 ? "s-empty" : p.stock < 5 ? "s-low" : "s-ok"}`}>
                    {p.stock} uds.
                  </span>
                </td>
                <td>
                  <div className="stock-adj">
                    <input
                      type="number" min="0" className="stock-input"
                      placeholder={p.stock}
                      value={stockEdit[p.id] ?? ""}
                      onChange={e => setStockEdit(prev => ({ ...prev, [p.id]: e.target.value }))}
                    />
                    <button
                      className="btn-adj"
                      onClick={() => updateStock(p.id)}
                      disabled={stockEdit[p.id] === undefined || stockEdit[p.id] === ""}
                    >✓</button>
                  </div>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn-icon edit" onClick={() => openEdit(p)} title="Editar">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button className="btn-icon del" onClick={() => remove(p.id)} title="Eliminar">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="6" className="table-empty">No se encontraron productos</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <h2 className="modal-title">{editId ? "Editar producto" : "Nuevo producto"}</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>

            {/* Emoji picker */}
            <div className="emoji-row">
              {EMOJIS.map(em => (
                <button
                  key={em}
                  className={`emoji-btn ${form.emoji === em ? "selected" : ""}`}
                  onClick={() => setForm(f => ({ ...f, emoji: em }))}
                >{em}</button>
              ))}
            </div>

            <div className="modal-fields">
              <div className="form-group">
                <label className="form-label">Nombre del producto</label>
                <input
                  className="form-input"
                  placeholder="Ej: Pan integral"
                  value={form.nombre}
                  onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                />
              </div>

              <div className="modal-row">
                <div className="form-group">
                  <label className="form-label">Precio (COP)</label>
                  {/* Campo con formato automático */}
                  <div className="precio-field">
                    <span className="precio-field-prefix">$</span>
                    <input
                      className="form-input precio-field-input"
                      inputMode="numeric"
                      placeholder="0"
                      value={form.precioDisplay}
                      onChange={handlePrecioChange}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Stock inicial</label>
                  <input
                    className="form-input"
                    type="number" min="0" placeholder="0"
                    value={form.stock}
                    onChange={e => setForm(f => ({ ...f, stock: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Categoría</label>
                <select
                  className="form-input"
                  value={form.categoria}
                  onChange={e => setForm(f => ({ ...f, categoria: e.target.value }))}
                >
                  {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="modal-foot">
              <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
              <button className="btn-primary" onClick={save}>
                {editId ? "Guardar cambios" : "Crear producto"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}