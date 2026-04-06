import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, usuarios }) {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (email, password) => {
    const user = usuarios.find(
      (u) => u.email === email.trim() && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      return { ok: true };
    }
    return { ok: false, error: "Correo o contraseña incorrectos" };
  };

  const logout = () => setCurrentUser(null);

  // Sync currentUser if it was edited (e.g. role changed)
  const refreshUser = (updatedUser) => {
    if (currentUser?.id === updatedUser.id) setCurrentUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);