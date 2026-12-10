import { useState, useEffect } from "react"; // Utilizo 'useEffect' para sincronizar un elemento que ha sido renderizado en la pantalla
import * as api from "./services/api";
import ApiKey from "./components/ApiKey";
import DirectorF from "./components/DirectorF";
import PeliculaF from "./components/PeliculaF";
import PeliculaL from "./components/PeliculaL";
//Importo la clase Cabecera y Aviso
import Cabecera from "./components/Cabecera";
import Aviso from "./components/Aviso";

export default function App() {
  //Controlo el estado (R6), en el que solo reemplaza
  const [peliculas, setPeliculas] = useState([]);
  const [directores, setDirectores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorAccion, setErrorAccion] = useState("");
  const [apiKey, setApiKey] = useState(
    () => sessionStorage.getItem(api.CLAVE_SESSION) ?? "",
  );
  const [peliculaEditar, setPeliculaEditar] = useState(null);
  const [filtarPrioridad, setFiltrarPrioridad] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const totalDirectores = directores.length;

  //Controlo el estado (R7), en el que utilizo 'useEffect' con la contante 'filtarPrioridad'
  useEffect(() => {
    let cancelado = false;
    //Creo la funcion 'cargar()'
    async function cargar() {
      setCargando(true);
      setErrorCarga("");

      //Creo un try catch para controlar las excepciónes que puedan ocurrir
      try {
        //Pido las películas con prioridad y sin prioridad, y los directores
        const [peliculas, directores] = await Promise.all([
          filtarPrioridad
            ? api.obtenerPeliculasPrioridad(filtarPrioridad)
            : api.obtenerPeliculas(),
          api.obtenerDirectores(),
        ]);
        if (!cancelado) {
          setPeliculas(peliculas);
          setDirectores(directores);
        }
      } catch (error) {
        //Compruebo si el servidor de (api-cine) está apagado
        if (!cancelado) {
          setErrorCarga(error.message);
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    }

    //llamo a la funcion cargar()
    cargar();

    return () => {
      cancelado = true;
    };
  }, [filtarPrioridad]);

  //Controlo el estado (R16), creo la función 'peliculasRefrescar()'
  //ya que tras crear, editar o eleminar una pelicula se refleje automaticamente, sin tener que recargar la página
  async function peliculasRefrescar() {
    try {
      const datos = filtarPrioridad
        ? await api.obtenerPeliculasPrioridad(filtarPrioridad)
        : await api.obtenerPeliculas();
      setPeliculas(datos); //llamo al set de peliculas, ya que creo un nuevo array
    } catch (error) {
      setErrorAccion(error.message);
    }
  }

  //Controlo el estado (R16), creo la funcion 'directoresRefrescar
  //ya que tras crear, editar o eleminar un director se refleje automaticamente, sin tener que recargar la página
  async function directoresRefrescar() {
    try {
      setDirectores(await api.obtenerDirectores());
    } catch (error) {
      setErrorAccion(error.message);
    }
  }

  //Creo el método 'ejecutarAccion' para comprobar el method: POST, PATCH y DELETE
  async function ejecutarAccion(operacion, refresco = peliculasRefrescar) {
    setOcupado(true);
    setErrorAccion("");
    try {
      await operacion();
      await refresco();
      return true;
    } catch (error) {
      setErrorAccion(error.message);
      return false;
    } finally {
      setOcupado(false);
    }
  }

  //Creo los handers para interactuar con la interfaz
  //Controlo el estado (R13), creo la funcion 'crearHanders'
  function crearHanders(datosPelicula) {
    return ejecutarAccion(() => api.crearPelicula(datosPelicula, apiKey));
  }

  //Controlo el estado (R14), creo la función actualiarHanders
  async function actualizarHanders(datosPelicula) {
    const ok = await ejecutarAccion(() =>
      api.actualizarPelicula(peliculaEditar.id, datosPelicula, apiKey),
    );
    //Compruebo el estado ok
    if (ok) {
      setPeliculaEditar(null);
    }
  }

  //Controlo el estado (R15), creo la función eliminarHanders
  function eliminarHanders(pelicula) {
    const seguro = window.confirm(
      `¿Seguro que quieres eliminar "${pelicula.titulo}"?`,
    );
    //Compruebo el seguro
    if (!seguro) return;
    return ejecutarAccion(() => api.eliminarpelicula(pelicula.id, apiKey));
  }

  //controlo el estado (R13), creo la función crearDirectorHanders
  function crearDirectorHanders(datosDirector) {
    return ejecutarAccion(
      () => api.crearDirector(datosDirector, apiKey),
      directoresRefrescar,
    );
  }

  //Creo el HTML
  return (
    <>
      {/* Se visualiza la barra superior con las pliculas y los directores */}
      <Cabecera
        totalPeliculas={peliculas.length}
        totalDirectores={totalDirectores}
      />

      <main className="container pb-5">
        {/*Se muestra un aviso si falla alguna operación */}
        <Aviso texto={errorAccion} onCerrar={() => setErrorAccion("")} />

        <div className="row g-4">
          {/*La columna izquierda con tiene los formularios */}
          <div className="col-12 col-lg-4">
            <ApiKey apiKey={apiKey} onGuardar={setApiKey} />

            <DirectorF onCrear={crearDirectorHanders} ocupado={ocupado} />

            <PeliculaF
              key={peliculaEditar ? peliculaEditar.id : "nueva"}
              directores={directores}
              peliculaEditar={peliculaEditar}
              onGuardar={(datos) =>
                peliculaEditar ? actualizarHanders(datos) : crearHanders(datos)
              }
              onCancelar={() => setPeliculaEditar(null)}
              ocupado={ocupado}
            />
          </div>

          {/* La columna derecha contiene la lista de películas, además con el filtro para filtrar por película*/}
          <section className="col-12 col-lg-8" aria-labelledby="titulo-lista">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <h2 id="titulo-lista" className="h4 mb-0">
                Películas{" "}
                <span className="badge text-bg-secondary">
                  {peliculas.length}
                </span>
              </h2>

              {/* Desplegable para filtar las películas por prioridad */}
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="filtro" className="form-label mb-0">
                  Prioridad:
                </label>
                <select
                  id="filtro"
                  className="form-select filtro-prioridad"
                  value={filtarPrioridad}
                  onChange={(e) => setFiltrarPrioridad(e.target.value)}
                >
                  <option value="">Todas</option>
                  <option value="Alta">Alta</option>
                  <option value="Media">Media</option>
                  <option value="Baja">Baja</option>
                </select>
              </div>
            </div>

            <PeliculaL
              peliculas={peliculas}
              cargando={cargando}
              error={errorCarga}
              onEditar={setPeliculaEditar}
              onEliminar={eliminarHanders}
            />
          </section>
        </div>
      </main>
    </>
  );
}
