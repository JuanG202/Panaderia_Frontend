# 🥐 Panadería — Sistema de Gestión

## Estructura de archivos

```
src/
├── theme.css                  ← Variables CSS globales (importar en main.jsx)
├── App.jsx                    ← Rutas + estado global
├── AuthContext.jsx            ← Contexto de autenticación
│
├── Login.jsx / .css           ← Pantalla de inicio de sesión
├── Navbar.jsx / .css          ← Barra de navegación (dinámica por rol)
│
├── AdminDashboard.jsx / .css  ← Dashboard del administrador
├── GestionInventario.jsx / .css ← CRUD de productos y stock
├── Reportes.jsx / .css        ← Informes de ventas
├── GestionUsuarios.jsx / .css ← CRUD de usuarios y roles
│
├── CajeraView.jsx / .css      ← Vista cajera (POS + ventas + turnos)
├── UsuarioView.jsx / .css     ← Vista cliente (menú + turno)
├── TurnosManager.jsx / .css   ← Gestión de cola (admin y cajera)
└── TurnoPantalla.jsx / .css   ← Pantalla pública de turno
```


## Acceso por rol

### 👑 Administrador
- Dashboard con KPIs en tiempo real
- Inventario: crear/editar/eliminar productos, ajustar stock
- Reportes: ventas por producto, por cajera, historial
- Usuarios: crear/editar/eliminar usuarios, asignar roles
- Turnos: gestionar cola

### 🛒 Cajera
- Caja POS: agregar/quitar productos, cobrar
- Mis ventas del día con totales
- Turnos: generar y llamar turnos

### 👤 Cliente
- Ver turno en atención
- Pedir su propio turno
- Ver catálogo de productos y precios

## Setup

```bash
npm install react-router-dom
```

En tu `main.jsx` importa el `theme.css` globalmente:
```jsx
import "./theme.css";
```

## Notas importantes

- El estado es en memoria (se pierde al recargar). Para producción conecta a una DB.
- La pantalla `/pantalla` es pública (no requiere login) — ábrela en una pantalla aparte.
- Los informes de ventas se alimentan automáticamente cada vez que una cajera cobra.
- Al cambiar el rol de un usuario desde Usuarios, el cambio aplica en su próximo login.