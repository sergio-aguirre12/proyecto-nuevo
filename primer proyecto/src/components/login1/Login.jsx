import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Aquí haces fetch a tu API para buscar usuario con ese email y clave
      const res = await fetch(`http://localhost:3000/usuarios?email=${email}&clave=${clave}`);
      const usuarios = await res.json();

      if (usuarios.length > 0) {
        const usuarioEncontrado = usuarios[0];
        alert(`✅ Bienvenido, ${usuarioEncontrado.nombre}!`);
        localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));
        navigate("/tareas"); // Redirige a tareas
      } else {
        alert("❌ Email o contraseña incorrectos");
      }
    } catch (error) {
      alert("❌ Error de conexión al servidor");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin}>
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
        <button type="submit">Entrar</button>
      </form>
      <p>
        ¿No tienes cuenta?{" "}
        <span className="link" onClick={() => navigate("/registro")}>
          Regístrate
        </span>
      </p>
    </div>
  );
};

export default Login;