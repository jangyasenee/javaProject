import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("jwt_token");
  return token ? children : <Navigate to="/user/signin" />;
};

export default ProtectedRoute;
