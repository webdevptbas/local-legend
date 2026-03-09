// SessionContext.js
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [sessionExpiry, setSessionExpiry] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state
  const navigate = useNavigate();

  // Function to handle login, including a backend call for admin credentials
  const handleLogin = async ({ username, password }, expiryInMinutes = 30) => {
    try {
      const response = await axios.post("http://192.168.18.118:5000/login", {
        username,
        password,
      });

      if (response.status === 200) {
        const adminData = response.data; // Store any additional data you get from the backend, e.g., username
        const expiryTime = Date.now() + expiryInMinutes * 60000; // Expiry in milliseconds

        setSession(adminData);
        setSessionExpiry(expiryTime);

        // Save session and expiry in localStorage
        localStorage.setItem("session", JSON.stringify(adminData));
        localStorage.setItem("sessionExpiry", expiryTime);

        navigate("/admin"); // Redirect to admin dashboard
      }
    } catch (error) {
      console.error("Login failed:", error);
      // Optionally handle error, e.g., set error state for login feedback
    }
  };

  // Function to handle logout
  const logout = (redirect = true) => {
    setSession(null);
    setSessionExpiry(null);
    localStorage.removeItem("session");
    localStorage.removeItem("sessionExpiry");

    if (redirect) {
      navigate("/admin/login"); // Redirect only when needed
    }
  };

  // Check for session validity on mount and refresh
  useEffect(() => {
    const storedSession = JSON.parse(localStorage.getItem("session"));
    const storedExpiry = localStorage.getItem("sessionExpiry");

    if (storedSession && storedExpiry && Date.now() < storedExpiry) {
      setSession(storedSession);
      setSessionExpiry(storedExpiry);
    } else {
      logout(false); // Expired or no session
    }

    setLoading(false); // Validation complete
  }, []);

  // Monitor session expiry
  useEffect(() => {
    if (sessionExpiry) {
      const timer = setTimeout(() => {
        logout();
      }, sessionExpiry - Date.now());
      return () => clearTimeout(timer); // Cleanup
    }
  }, [sessionExpiry]);

  return (
    <SessionContext.Provider value={{ session, handleLogin, logout }}>
      {children}
    </SessionContext.Provider>
  );
};
