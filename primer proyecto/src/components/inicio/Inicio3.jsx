import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import "./inicio2.css";

const Inicio = () => {
  const navigate = useNavigate();
  const boxRef = useRef();

  const entrarLogin = () => {
    boxRef.current.classList.add("salir-volando");
    setTimeout(() => {
      navigate("/login");
    }, 700);
  };

  const entrarRegistro = () => {
    boxRef.current.classList.add("salir-volando");
    setTimeout(() => {
      navigate("/registro");
    }, 700);
  };

  return (
    <div className="inicio-contenedor">
      <div className="inicio-box" ref={boxRef}>
        <h1 className="titulo">Bienvenido al organizador de tareas</h1>
        <h1 className="titulo">de</h1>
        <h1 className="titulo">sergio aguirre</h1>
        <p className="subtitulo">Organiza tu día de forma fácil y rápida</p>

        <div className="botones-inicio">
          <button className="boton-entrar" onClick={entrarLogin}>
            Iniciar Sesión
          </button>
          <button className="boton-registro" onClick={entrarRegistro}>
            Registrarse
          </button>
        </div>
      </div>
    </div>
  );
};

export default Inicio;