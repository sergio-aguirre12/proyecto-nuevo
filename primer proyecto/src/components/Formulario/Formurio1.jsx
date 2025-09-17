import { useState } from "react"; 
import "./Formulario.css"; 

const Formulario = ({ onAgregar }) => {
  const [texto, setTexto] = useState(""); //guarda el texto del input

  
  const handleChange = (e) => setTexto(e.target.value);

  // detecta el enter 
  const handleSubmit = () => {
    if (texto.trim() === "") {  // Si el input esta vacio
      alert("Ingrese un texto"); 
      return; 
    }

    // Crea una nueva tarea con el texto actual // funcion de fecha y hora
    const nuevaTarea = {
  texto,
  completada: false,
  fecha: new Date().toLocaleString('es-ES', {
    weekday: 'long',     
    day: 'numeric',      
    month: 'long',       
    hour: '2-digit',    
    minute: '2-digit'    
  })
};

    
    // Limpia el campo de texto después de agregar
    onAgregar(nuevaTarea); 
    setTexto(""); 
  };

  // Detecta si el usuario presiona Enter mientras escribe
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  
  {/* Contenedor para aplicar estilos */}
  return (
    <div className="formulario"> 
      <input
        type="text"
        value={texto}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Escribe una tarea"
      />
      <button onClick={handleSubmit}>Agregar</button> 
    </div>
  );
};

export default Formulario; 