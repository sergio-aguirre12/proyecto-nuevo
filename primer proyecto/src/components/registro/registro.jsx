import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { verificarEmail, registrarUsuario } from "./../../services/Servicios1";
import "./Registro.css";

const Registro = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const navigate = useNavigate();

  const handleRegistro = async (e) => {
    e.preventDefault();

    try {
      const existe = await verificarEmail(email);
      if (existe) {
        alert("⚠️ Este correo ya está registrado");
        return;
      }

      const nuevoUsuario = { nombre, email, clave };
      const exito = await registrarUsuario(nuevoUsuario);

      if (exito) {
        alert("✅ Registro exitoso");
        navigate("/login");
      } else {
        alert("❌ Error al registrar usuario");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ No se pudo conectar con el servidor");
    }
  };

  return (
    <div className="form-container">
      <h2>Registrarse</h2>
      <form onSubmit={handleRegistro}>
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          required
        />
        <button type="submit">Crear cuenta</button>
      </form>
      <p>
        ¿Ya tienes cuenta?{" "}
        <span className="link" onClick={() => navigate("/login")}>
          Inicia sesión
        </span>
      </p>
    </div>
  );
};

export default Registro;