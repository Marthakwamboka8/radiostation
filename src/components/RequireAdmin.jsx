import React from "react";
import { Navigate } from "react-router-dom";

// Convenience check only. The real protection is requireAdmin on the server.
const isTokenValid = (token) => {
  try {
    const body = token.split(".")[0];
    const json = JSON.parse(
      atob(body.replace(/-/g, "+").replace(/_/g, "/"))
    );
    return json.role === "admin" && json.exp > Date.now();
  } catch (e) {
    return false;
  }
};

const RequireAdmin = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  if (!token || !isTokenValid(token)) {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default RequireAdmin;
