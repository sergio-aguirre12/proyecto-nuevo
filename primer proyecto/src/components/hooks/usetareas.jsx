// src/components/hooks/useTareas.js
import { useState, useEffect } from "react";
import {
  obtenerTareas,
  agregarTarea as agregarTareaAPI,
  eliminarTarea as eliminarTareaAPI,
  actualizarTarea as actualizarTareaAPI,
} from "../../services/Servicios1.jsx";

const useTareas = () => {
  const [tareas, setTareas] = useState([]);

  // Cargar tareas desde el backend
  useEffect(() => {
    const cargar = async () => {
      const tareasGuardadas = await obtenerTareas();
      setTareas(tareasGuardadas);
    };
    cargar();
  }, []);

  // Agregar tarea
  const agregar = async (tarea) => {
    const nuevaTarea = await agregarTareaAPI(tarea);
    setTareas((prev) => [...prev, nuevaTarea]);
  };

  // Eliminar tarea
  const eliminar = async (id) => {
    await eliminarTareaAPI(id);
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  // Completar o descompletar
  const completar = async (id, tarea) => {
    const tareaActualizada = await actualizarTareaAPI(id, {
      ...tarea,
      completada: !tarea.completada,
    });
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? tareaActualizada : t))
    );
  };

  // Editar texto
  const editar = async (id, tareaEditada) => {
    const actualizada = await actualizarTareaAPI(id, tareaEditada);
    setTareas((prev) => prev.map((t) => (t.id === id ? actualizada : t)));
  };

  return {
    tareas,
    agregar,
    eliminar,
    completar,
    editar,
  };
};

export default useTareas;











