import { useState } from "react";
import { useAuth } from "./AuthContext";
import "../styles/Login.css";
import "../styles/theme.css";

export default function Login() {
  const { login } = useAuth();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const result = login(email, password);
    if (!result.ok) setError(result.error);
  };

  return (
    <div className="login-page">

      {/* ── Hero ── */}
      <div className="login-hero">
        <div className="login-hero-deco login-hero-deco-1" />
        <div className="login-hero-deco login-hero-deco-2" />
        <div className="login-hero-inner">
          <span className="login-hero-emoji">🥐</span>
          <h1 className="login-hero-name">Panadería<br />Artesanal</h1>
          <p className="login-hero-tagline">Sistema de gestión interno</p>
        </div>
      </div>

      {/* ── Formulario ── */}
      <div className="login-form-panel">
        <div className="login-form-inner">
          <h2 className="login-form-title">Bienvenido</h2>
          <p className="login-form-sub">Ingresa tus credenciales para continuar</p>

          {error && (
            <div className="form-error">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="correo@panaderia.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">Iniciar sesión</button>
          </form>

          {/* Demo credentials */}
          <div className="login-hint">
            <strong>Cuentas de demostración:</strong><br />
            Admin: admin@panaderia.com / admin123<br />
            Cajera: cajera@panaderia.com / cajera123<br />
            Usuario: usuario@panaderia.com / usuario123
          </div>
        </div>
      </div>

    </div>
  );
}