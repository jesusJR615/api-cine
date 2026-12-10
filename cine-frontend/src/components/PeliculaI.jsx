//Esta clase consiste en la creación de trajetas
//para mostrar el contenido de una peícula

//Asigno el color a la tarjeta según el de prioridad que tenga esa película
function badgePrioridad(prioridad) {
  switch (prioridad) {
    case "Alta":
      return "text-bg-danger";
    case "Media":
      return "text-bg-warning";
    default:
      return "text-bg-secondary"; 
  }
}

export default function PeliculaI({ pelicula, editar, eliminar }) {
  return (
    <article className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        {/* Muestro el título de la película junto con su prioridad */}
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h3
            className="h6 card-title mb-0 pelicula-titulo"
            title={pelicula.titulo}
          >
            {pelicula.titulo}
          </h3>
          <span className={`badge ${badgePrioridad(pelicula.prioridad)}`}>
            {pelicula.prioridad}
          </span>
        </div>

        <p className="small text-body-secondary mb-1">
          {pelicula.año} · {pelicula.genero}
        </p>

        <p className="card-text small text-body-secondary pelicula-descripcion">
          {pelicula.descripcion}
        </p>

        <p className="small mb-1">
          <i
            className="bi bi-star-fill text-warning me-1"
            aria-hidden="true"
          ></i>
          {pelicula.valoracion}/10
        </p>

        <p className="small mb-2">
          <i className="bi bi-person-video2 me-1" aria-hidden="true"></i>
          {pelicula.director
            ? `${pelicula.director.nombre} ${pelicula.director.apellido}`
            : "Sin director"}
        </p>

        {/*Controlo el estado (R14, R15)*/}
        <div className="mt-auto d-flex gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => editar(pelicula)}
          >
            <i className="bi bi-pencil me-1" aria-hidden="true"></i>Editar
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            aria-label={`Eliminar «${pelicula.titulo}»`}
            onClick={() => eliminar(pelicula)}
          >
            <i className="bi bi-trash me-1" aria-hidden="true"></i>Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
