//Esta clase consiste en la creación del formularió de películas
import { useState } from "react";
import DirectorS from "./DirectorS";

//Creo los elementos del formulario vacios
//Valoración por defecto a 0 y prioridad por defecto 'Media'
const elementosVacios = {
  titulo: "",
  descripcion: "",
  anio: "",
  genero: "",
  valoracion: "0",
  prioridad: "Media",
  directorID: "",
};

//Creo la funcion 'estadoPelicula' para convertir los elementos del backend 'api-cine' al formaulario
function estadoPelicula(pelicula) {
  //Compruebo el estado de la pelicula
  if (!pelicula) return elementosVacios;
  return {
    titulo: pelicula.titulo,
    descripcion: pelicula.descripcion,
    anio: String(pelicula.año), //convierto el año de la pelicula a texto (String) ya que los input del formulario se manejan con texto
    genero: pelicula.genero,
    valoracion: String(pelicula.valoracion), //Realizo exactamente lo mismo que en año
    prioridad: pelicula.prioridad,
    directorID: String(pelicula.directorID), //Realizo lo mismo que el año y que la valoración
  };
}

//Creo la funcion 'formPelicula' para crear el formulario donde se van a introducir los valores
export default function FormPelicula({
  directores,
  peliculaEditar,
  onGuardar,
  onCancelar,
  ocupado,
}) {
  const [datos, setDatos] = useState(() => estadoPelicula(peliculaEditar));
  const [errorFormulario, setErrorFormulario] = useState("");

  //Manejo el estado (R6) para realizar la actualización de los campos del formulario
  function cambiarCampo(campo, valor) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  }

  //Manejo el envio del formulario
  function envioFormulario(e) {
    e.preventDefault();

    //convierto a string anio, valoracion y directorID ya que son números enteros y el formulario, solo maneja texto (String)
    const anio = Number(datos.anio);
    const valoracion = Number(datos.valoracion);
    const directorID = Number(datos.directorID);

    //Realizo todas las comprobaciones
    if (datos.titulo.trim().length < 3) {
      setErrorFormulario("El título debe tener al menos 3 caracteres.");
      return;
    }
    if (datos.descripcion.trim() && datos.descripcion.trim().length < 3) {
      setErrorFormulario(
        "La descripción, si se rellena, debe tener al menos 3 caracteres.",
      );
      return;
    }
    if (!Number.isInteger(anio) || anio < 1895 || anio > 2100) {
      setErrorFormulario("El año debe ser un número entero entre 1895 y 2100.");
      return;
    }
    if (!Number.isInteger(valoracion) || valoracion < 0 || valoracion > 10) {
      setErrorFormulario(
        "La valoración debe ser un número entero entre 0 y 10.",
      );
      return;
    }
    if (!directorID) {
      setErrorFormulario("Debes elegir un director.");
      return;
    }

    setErrorFormulario("");

    //Creo el cuerpo JSON para las peticiones POST Y PATCH
    onGuardar({
      titulo: datos.titulo.trim(),
      descripcion: datos.descripcion.trim(),
      año: anio,
      genero: datos.genero.trim(),
      valoracion,
      prioridad: datos.prioridad,
      directorID,
    });
  }

  //creación del formulario con HTML
  return (
    <section
      className="card shadow-sm mb-4"
      aria-labelledby="titulo-form-pelicula"
    >
      <div className="card-body">
        <h2 id="titulo-form-pelicula" className="h5 card-title">
          {peliculaEditar
            ? `Editar: ${peliculaEditar.titulo}`
            : "Nueva película"}
        </h2>

        <form onSubmit={envioFormulario} noValidate>
          {" "}
          {/* manejo el estado (R11) */}
          {/* Utilizo una columna para el dispositivo móvil y dos columnas para pantallas más grandes (como tablet o portátil) */}
          <div className="row g-3">
            <div className="col-12">
              <label htmlFor="titulo" className="form-label">
                Título
              </label>
              <input
                id="titulo"
                className="form-control"
                value={datos.titulo}
                onChange={(e) => cambiarCampo("titulo", e.target.value)}
                disabled={ocupado}
              />
            </div>

            <div className="col-12">
              <label htmlFor="descripcion" className="form-label">
                Descripción
              </label>
              <textarea
                id="descripcion"
                className="form-control"
                rows="2"
                value={datos.descripcion}
                onChange={(e) => cambiarCampo("descripcion", e.target.value)}
                disabled={ocupado}
              />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="anio" className="form-label">
                Año
              </label>
              <input
                id="anio"
                type="number" //el tipo lo establezco númerico, pero en el imput del formulario sigue siendo un texto (String)
                className="form-control"
                value={datos.anio}
                onChange={(e) => cambiarCampo("anio", e.target.value)}
                disabled={ocupado}
              />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="genero" className="form-label">
                Género
              </label>
              <input
                id="genero"
                className="form-control"
                value={datos.genero}
                onChange={(e) => cambiarCampo("genero", e.target.value)}
                disabled={ocupado}
              />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="valoracion" className="form-label">
                Valoración (0-10)
              </label>
              <input
                id="valoracion"
                type="number" //Ocurre los mismo que en el año (anio)
                min="0"
                max="10"
                className="form-control"
                value={datos.valoracion}
                onChange={(e) => cambiarCampo("valoracion", e.target.value)}
                disabled={ocupado}
              />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="prioridad" className="form-label">
                Prioridad
              </label>
              <select
                id="prioridad"
                className="form-select"
                value={datos.prioridad}
                onChange={(e) => cambiarCampo("prioridad", e.target.value)}
                disabled={ocupado}
              >
                {/* Establezco las distintas opciones de prioridad)*/}
                <option value="Alta">Alta</option>
                <option value="Media">Media</option>
                <option value="Baja">Baja</option>
              </select>
            </div>

            {/* controlo el estado (R5), llamo a la clase DirectorS, para poder seleccionar un director */}
            <div className="col-12">
              <DirectorS
                directores={directores}
                valor={datos.directorID}
                onChange={(v) => cambiarCampo("directorID", v)}
                deshabilitado={ocupado}
              />
            </div>
          </div>
          {/* controlo el estado (R9, R17), este estado indica que habido un error en el formulario al crear la película */}
          {errorFormulario && (
            <div className="alert alert-danger py-2 mt-3 mb-0" role="alert">
              {errorFormulario}
            </div>
          )}
          <div className="d-flex gap-2 mt-3">
            <button
              type="submit"
              className="btn btn-primary flex-grow-1"
              disabled={ocupado}
            >
              {ocupado ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  Guardando…
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-1" aria-hidden="true"></i>
                  {peliculaEditar ? "Guardar cambios" : "Crear película"}
                </>
              )}
            </button>

            {/* controlo el estado (R9), este estado salta cuando una película esta ocupada o no se ha podido cancelar */}
            {peliculaEditar && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancelar}
                disabled={ocupado}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
