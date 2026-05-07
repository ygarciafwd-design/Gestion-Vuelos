
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import Dashboard from "../pages/Dashboard";
import Vuelos from "../pages/Vuelos";
import Reservas from "../pages/Reservas";
import Tickets from "../pages/Tickets";
import Pagos from "../pages/Pagos";
import Usuarios from "../pages/Usuarios";
import Aviones from "../pages/Aviones";
import Aeropuertos from "../pages/Aeropuertos";

function Routing() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="vuelos" element={<Vuelos />} />
          <Route path="reservas" element={<Reservas />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="pagos" element={<Pagos />} />
          <Route path="usuarios" element={<Usuarios />} />
          <Route path="aviones" element={<Aviones />} />
          <Route path="aeropuertos" element={<Aeropuertos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Routing;