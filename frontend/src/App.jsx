import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import TaskManager from "./components/TaskManager";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleLogin = (accessToken) => {
    setToken(accessToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const handleSwitchToRegister = () => {
    setShowRegister(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
  };

  const handleRegister = () => {
    setShowRegister(false);
  };

  return (
    <div className="app">
      {!token ? (
        showRegister ? (
          <Register onRegister={handleRegister} onSwitchToLogin={handleSwitchToLogin} />
        ) : (
          <Login onLogin={handleLogin} onSwitchToRegister={handleSwitchToRegister} />
        )
      ) : (
        <TaskManager token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}
