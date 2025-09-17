const API_TAREAS_URL = "http://localhost:3000/tareas";
const API_USUARIOS_URL = "http://localhost:3000/usuarios";

// ================== TAREAS ===================

// Obtener todas las tareas (GET)
export const obtenerTareas = async () => {
  const respuesta = await fetch(API_TAREAS_URL);
  if (!respuesta.ok) throw new Error("Error al obtener tareas");
  const datos = await respuesta.json();
  return datos;
};

// Agregar una nueva tarea (POST)
export const agregarTarea = async (tarea) => {
  const respuesta = await fetch(API_TAREAS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tarea),
  });
  if (!respuesta.ok) throw new Error("Error al agregar tarea");
  const nuevaTarea = await respuesta.json();
  return nuevaTarea;
};

// Eliminar una tarea por ID (DELETE)
export const eliminarTarea = async (id) => {
  const respuesta = await fetch(`${API_TAREAS_URL}/${id}`, {
    method: "DELETE",
  });
  if (!respuesta.ok) throw new Error("Error al eliminar tarea");
};

// Editar una tarea existente (PUT)
export const actualizarTarea = async (id, tarea) => {
  const respuesta = await fetch(`${API_TAREAS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tarea),
  });
  if (!respuesta.ok) throw new Error("Error al actualizar tarea");
  const tareaEditada = await respuesta.json();
  return tareaEditada;
};

// ================== USUARIOS ===================

// Verificar si el email ya está registrado
export const verificarEmail = async (email) => {
  const res = await fetch(`${API_USUARIOS_URL}?email=${email}`);
  if (!res.ok) throw new Error("Error al verificar email");
  const data = await res.json();
  return data.length > 0;
};

// Registrar nuevo usuario
export const registrarUsuario = async (usuario) => {
  const res = await fetch(API_USUARIOS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario),
  });
  if (!res.ok) throw new Error("Error al registrar usuario");
  return res.ok;
};