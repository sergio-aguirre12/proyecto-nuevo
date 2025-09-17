import { useState } from "react";
import ModalConfirmacion from "../ModalConfirmacion/ModalConfirmacion1.jsx";
import "./Tarea.css";

const Tarea = ({ tarea, onEliminar, onCompletar, onEditar }) => {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.texto);
  const [nuevaFecha, setNuevaFecha] = useState(tarea.fecha || "");
  const [textoOriginal, setTextoOriginal] = useState(tarea.texto);
  const [fechaOriginal, setFechaOriginal] = useState(tarea.fecha || "");
  const [mostrarModal, setMostrarModal] = useState(false);

  // Guardar el texto actual antes de editar
  const activarModoEdicion = () => {
    setTextoOriginal(tarea.texto);
    setFechaOriginal(tarea.fecha || "");
    setNuevoTexto(tarea.texto);
    setNuevaFecha(tarea.fecha || "");
    setModoEdicion(true);
  };
  // Restaurar el texto original
  const cancelarEdicion = () => {
    setNuevoTexto(textoOriginal);
    setNuevaFecha(fechaOriginal);
    setModoEdicion(false);
  };

  const guardarCambios = () => {
    if (nuevoTexto.trim() === "") return;

    onEditar(tarea.id, {
      ...tarea,
      texto: nuevoTexto,
      fecha: nuevaFecha
    });

    setModoEdicion(false);
  };

  const confirmarEliminar = () => {
    onEliminar(tarea.id);
    setMostrarModal(false);
  };

  return (
    <div className="tarea">
      <input
      /* Checkbox para marcar como completada */
        type="checkbox"
        checked={tarea.completada}
        onChange={() => onCompletar(tarea.id, tarea)}
      />

      {modoEdicion ? (
        <>
          <input
            type="text"
            value={nuevoTexto}
            onChange={(e) => setNuevoTexto(e.target.value)}
          />
          <input
            type="date"
            value={nuevaFecha}
            onChange={(e) => setNuevaFecha(e.target.value)}
          />
        </>
      ) : (
        <>
          <span className={tarea.completada ? "completada" : ""}>
            {tarea.texto}
          </span>
          {tarea.fecha && <p className="fecha-tarea">📅 {tarea.fecha}</p>}
        </>
      )}

      {modoEdicion ? (
        <>
          <button onClick={guardarCambios}>Guardar</button>
          <button onClick={cancelarEdicion}>Cancelar</button>
        </>
      ) : (
         /* Botones de edición */
        <button onClick={activarModoEdicion}>Editar</button>
      )}

      {/* Botón eliminar siempre visible */}
      <button onClick={() => setMostrarModal(true)}>Eliminar</button>

      {mostrarModal && (

        /* Modal de confirmación */
        <ModalConfirmacion
          mensaje="¿Estás seguro que quieres eliminar esta tarea?"
          onConfirmar={confirmarEliminar}
          onCancelar={() => setMostrarModal(false)}
        />
      )}
    </div>
  );
};

export default Tarea;