import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Vault from "./pages/Vault";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/vault" element={<Vault />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
