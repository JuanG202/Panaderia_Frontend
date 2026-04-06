import { useState } from "react";
import "../styles/GestionUsuarios.css";
import "../styles/GestionInventario.css";

const ROLES = ["admin", "cajera", "usuario"];
const ROL_LABEL = { admin: "Administrador", cajera: "Cajera", usuario: "Cliente" };

const emptyForm = { nombre: "", email: "", password: "", rol: "usuario" };

export default function GestionUsuarios({ usuarios, setUsuarios }) {
  const [form,     setForm]     = useState(emptyForm);
  const [editId,   setEditId]   = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search,   setSearch]   = useState("");

  const filtered = usuarios.filter(u =>
    u.nombre.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openNew  = () => { setForm(emptyForm); setEditId(null); setShowForm(true); };
  const openEdit = (u) => {
    setForm({ nombre: u.nombre, email: u.email, password: u.password, rol: u.rol });
    setEditId(u.id); setShowForm(true);
  };

  const save = () => {
    if (!form.nombre.trim() || !form.email.trim() || !form.password.trim()) return;
    if (editId) {
      setUsuarios(prev => prev.map(u => u.id === editId ? { ...u, ...form } : u));
    } else {
      const exists = usuarios.find(u => u.email === form.email);
      if (exists) return alert("Ya existe un usuario con ese correo.");
      setUsuarios(prev => [...prev, { id: Date.now(), ...form }]);
    }
    setShowForm(false);
  };

  const remove = (id) => {
    if (id === 1) return alert("No puedes eliminar el administrador principal.");
    if (!confirm("¿Eliminar este usuario?")) return;
    setUsuarios(prev => prev.filter(u => u.id !== id));
  };

  const changeRol = (id, rol) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, rol } : u));
  };

  return (
    <div className="usr-page">
      {/* Header */}
      <div className="usr-header">
        <div>
          <p className="page-sup">Administración</p>
          <h1 className="page-title">Usuarios</h1>
        </div>
        <div className="usr-header-actions">
          <div className="search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input className="search-input" placeholder="Buscar usuario…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={openNew}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Nuevo usuario
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div className="usr-table-wrap">
        <table className="usr-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Contraseña</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="prod-cell">
                    <div className="usr-av">{u.nombre[0]}</div>
                    <span style={{ fontWeight: 500 }}>{u.nombre}</span>
                  </div>
                </td>
                <td style={{ color: "var(--text-muted)" }}>{u.email}</td>
                <td>
                  <span className="pass-dots">••••••••</span>
                </td>
                <td>
                  <select
                    className="rol-select"
                    value={u.rol}
                    onChange={e => changeRol(u.id, e.target.value)}
                    disabled={u.id === 1}
                  >
                    {ROLES.map(r => <option key={r} value={r}>{ROL_LABEL[r]}</option>)}
                  </select>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn-icon edit" onClick={() => openEdit(u)} title="Editar">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button className="btn-icon del" onClick={() => remove(u.id)} title="Eliminar" disabled={u.id === 1}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="5" className="table-empty">No se encontraron usuarios</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <h2 className="modal-title">{editId ? "Editar usuario" : "Nuevo usuario"}</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <div className="modal-fields">
              <div className="form-group">
                <label className="form-label">Nombre completo</label>
                <input className="form-input" placeholder="Ej: María García" value={form.nombre}
                  onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Correo electrónico</label>
                <input className="form-input" type="email" placeholder="correo@panaderia.com" value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
              <div className="modal-row">
                <div className="form-group">
                  <label className="form-label">Contraseña</label>
                  <input className="form-input" type="text" placeholder="mínimo 6 caracteres" value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Rol</label>
                  <select className="form-input" value={form.rol}
                    onChange={e => setForm(f => ({ ...f, rol: e.target.value }))}>
                    {ROLES.map(r => <option key={r} value={r}>{ROL_LABEL[r]}</option>)}
                  </select>
                </div>
              </div>
              {/* Role explanation */}
              <div className="rol-hint">
                {{
                  admin:   "👑 Acceso total: dashboard, inventario, reportes y usuarios.",
                  cajera:  "🛒 Acceso a: caja POS, historial de ventas y turnos.",
                  usuario: "👤 Acceso a: consulta de productos y pantalla de turnos.",
                }[form.rol] ?? ""}
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
              <button className="btn-primary" onClick={save}>
                {editId ? "Guardar cambios" : "Crear usuario"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}