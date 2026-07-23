import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/api.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("asala_user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
    applyA11y(JSON.parse(localStorage.getItem("asala_a11y") || "{}"));
  }, []);

  const login = async (credentials) => { const { data } = await authService.login(credentials); persist(data); return data; };
  const register = async (payload) => { const { data } = await authService.register(payload); persist(data); return data; };
  const persist = (data) => { localStorage.setItem("asala_token", data.token); localStorage.setItem("asala_user", JSON.stringify(data)); setUser(data); };
  const logout = () => { localStorage.removeItem("asala_token"); localStorage.removeItem("asala_user"); setUser(null); };

  return <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>{children}</AuthContext.Provider>;
};

export const applyA11y = (a11y = {}) => {
  document.body.classList.toggle("a11y-contrast", !!a11y.highContrast);
  document.body.classList.toggle("a11y-large", !!a11y.largeText);
};

export const useAuth = () => useContext(AuthContext);
