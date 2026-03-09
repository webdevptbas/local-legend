// components/AdminLogin.js
import React, { useState, useContext } from "react";
import "./Admin.css";
import { SessionContext } from "../../context/SessionContext";

const AdminLogin = () => {
  const { handleLogin } = useContext(SessionContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    handleLogin({ username, password });
  };

  return (
    <form
      className="login-form"
      onSubmit={onSubmit}
      style={{ margin: "20px 50px" }}
    >
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default AdminLogin;
