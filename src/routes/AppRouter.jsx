import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import AdminDashboard from "../pages/AdminDashboard";
import ClientDashboard from "../pages/ClientDashboard";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/client-dashboard" element={<ClientDashboard />} />

      <Route path="*" element={<Navigate to="/" replace />} /> #si se mete una ruta que no existe se redirige a home
    </Routes>
  );
}