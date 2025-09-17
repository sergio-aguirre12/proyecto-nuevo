import useTareas from "../components/hooks/usetareas";
import Formulario from "../components/Formulario/Formurio1.jsx";
import Listatareas from "../components/Listatareas/Listatareas.jsx";

const Home = () => {
  const { tareas, agregar, eliminar, completar, editar } = useTareas();

  return (
    <div className="home">
      <h1>Lista de Tareas</h1>

      <Formulario onAgregar={agregar} />

      <Listatareas
        tareas={tareas}
        onEliminar={eliminar}
        onCompletar={completar}
        onEditar={editar}
      />
    </div>
  );
};

export default Home;
