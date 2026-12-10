// Muestra la barra superior de la aplicación y muestra los contadores de películas y directores
function Cabecera({ totalPeliculas, totalDirectores }) {
  return (
    <header className="navbar bg-primary mb-4" data-bs-theme="dark">
      <div className="container">
        <h1 className="navbar-brand mb-0 fs-4">
          <i className="bi bi-film me-2" aria-hidden="true"></i>
          Gestor de cine
        </h1>
        <span className="navbar-text text-white">
          {totalPeliculas} películas · {totalDirectores} directores
        </span>
      </div>
    </header>
  );
}

export default Cabecera;