//Esta clase se encarga de la lista de películas
//se controla el estado (R9), que se utiliza cuando está cargando
//habido un error en la carga, sin datos o tiene datos mal introducidos

import PeliculaI from "./PeliculaI";

export default function PeliculaL({
  peliculas,
  cargando,
  error,
  onEditar,
  onEliminar,
}) {
  //compruebo si la película esta cargando 
  if (cargando) {
    return (
      <div
        className="d-flex align-items-center gap-2 text-body-secondary"
        role="status"
      >
        <span
          className="spinner-border spinner-border-sm"
          aria-hidden="true"
        ></span>
        Cargando películas…
      </div>
    );
  }

  //Compruebo el error, ya que puede ser que el servidor del backend este apagado
  if (error) {
    return (
      <div
        className="alert alert-danger d-flex align-items-center gap-2"
        role="alert"
      >
        <i className="bi bi-wifi-off" aria-hidden="true"></i>
        No se puede cargar la lista de películas: {error}
      </div>
    );
  }

  // Si no hay películas guardadas, muestro un mensaje avisando al usuario
  if (peliculas.length === 0) {
    return (
      <div className="text-center text-body-secondary bg-body border rounded-3 p-5">
        <i className="bi bi-film fs-1 d-block mb-2" aria-hidden="true"></i>
        <p className="mb-0">
          No hay películas. Crea la primera con el formulario.
        </p>
      </div>
    );
  }

  //Si el servidor responde, puede ser que responda con datos o sin datos
  return (
    <section aria-label="Películas">
      {/* Muestro las películas en una columnas en dispositivos móviles y en dos columnas para pantallas más grandes (como en tablet o en portátiles) */}
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {peliculas.map((pelicula) => (
          <div className="col" key={pelicula.id}>
            <PeliculaI
              pelicula={pelicula}
              editar={onEditar}
              eliminar={onEliminar}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
