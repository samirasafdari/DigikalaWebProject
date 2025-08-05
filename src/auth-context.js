// auth-context.js
import React, { createContext, useState, useContext } from "react";

// Option A: give it a safe default shape so that useContext never returns null
const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
});

// Option B: use null default but guard below
// const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (u) => setUser(u);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// custom hook that throws if used outside Provider
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
