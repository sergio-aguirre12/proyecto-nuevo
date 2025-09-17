
import Tarea from "../Tarea/Tarea1";
import "../Listatareas/Listatareas1.css";

const Listatareas = ({ tareas, onEliminar, onCompletar,onEditar  }) => {
  if (tareas.length === 0) {
    return <p>No existen tareas</p>;
  }

  const completadas = tareas.filter((t) => t.completada).length;

  return (
    <div className="lista-tareas">
      <p>Tareas completadas: {completadas}</p>
      {tareas.map((tarea) => (
        <Tarea
          key={tarea.id}
          tarea={tarea}
          onEliminar={onEliminar}
          onCompletar={onCompletar}
          onEditar={onEditar}
        />
      ))}
    </div>
  );
};


export default Listatareas;
