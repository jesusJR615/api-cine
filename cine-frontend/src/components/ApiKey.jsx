//Esta clase se encarga de solicitar la apikey para poder
//realizar peticiones como añadir, actualizar, editar o eliminar
import { useState } from "react";
import { CLAVE_SESSION } from "../services/api";

export default function ApiKey({ apiKey, onGuardar }) {
  const [valor, setValor] = useState("");

  //Para realizar una acción en el formulario, priemero tienes que guardar la clave correcta
  function claveGuardada(e) {
    e.preventDefault();
    sessionStorage.setItem(CLAVE_SESSION, valor);
    onGuardar(valor);
    setValor("");
  }

  //Quito la clave, si ya no se va a utilizar
  function claveQuitada() {
    sessionStorage.removeItem(CLAVE_SESSION);
    onGuardar("");
  }

  return (
    //Creo una seccion y dentro de está seccion creo el formulario
    <section className="card shadow-sm mb-4" aria-labelledby="titulo-clave">
      <div className="card-body">
        <h2 id="titulo-clave" className="h5 card-title">
          Acceso a operaciones protegidas
        </h2>

        <form onSubmit={claveGuardada}>
          <label htmlFor="api-key" className="form-label">
            Clave de API
          </label>

          {/* Agrupo el icono, el texto y el botón en la misma linea */}
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-key" aria-hidden="true"></i>
            </span>
            <input
              id="api-key"
              type="password"
              className="form-control"
              value={valor}
              autoComplete="off"
              placeholder="Escribe aquí tu clave"
              onChange={(e) => setValor(e.target.value)}
            />
            <button type="submit" className="btn btn-outline-primary">
              Usar
            </button>
          </div>
        </form>

        {/* Estado de la clave (R9) */}
        {apiKey ? (
          <p className="form-text mt-2 mb-0">
            Clave activa para esta sesión.{" "}
            <button
              type="button"
              className="btn btn-link btn-sm p-0 align-baseline"
              onClick={claveQuitada}
            >
              Quitar
            </button>
          </p>
        ) : (
          <p className="form-text mt-2 mb-0">
            Sin clave: solo podrás consultar.
          </p>
        )}
      </div>
    </section>
  );
}
