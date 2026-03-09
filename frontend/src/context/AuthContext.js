import React, { createContext, useState, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null); // Stores admin info if logged in

  const login = async (credentials) => {
    try {
      const response = await axios.post("/login", credentials);
      setAdmin(response.data.admin); // Assuming backend sends admin data on success
      localStorage.setItem("authToken", response.data.token); // Store token for persistence
      return true;
    } catch (error) {
      console.error("Login failed", error);
      return false;
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem("authToken");
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
