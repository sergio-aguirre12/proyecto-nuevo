import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Inicio1 from "../components/inicio/Inicio3"; 
import Login from "../components/login1/Login";      // Importa tu Login
import Registro from "../components/registro/registro";  // Importa tu Registro

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Inicio1 />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/tareas" element={<Home />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;