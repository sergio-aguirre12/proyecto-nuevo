import React from "react";
import "./ModalConfirmacion.css";

const ModalConfirmacion = ({ mensaje, onConfirmar, onCancelar }) => {
  return (
    <div className="modal-fondo">
      <div className="modal-contenido">
        <p>{mensaje}</p>
        <div className="botones">
          <button className="btn-cancelar" onClick={onCancelar}>Cancelar</button>
          <button className="btn-eliminar" onClick={onConfirmar}>Eliminar</button>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirmacion;