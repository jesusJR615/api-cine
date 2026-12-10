// Muestra una alerta de éxito o de error si se recibe un mensaje
function Aviso({ texto, tipo = "error", onCerrar }) {
  if (!texto) return null;

  const esError = tipo === "error";
  const clase = esError ? "alert-danger" : "alert-success";
  const icono = esError ? "bi-exclamation-triangle-fill" : "bi-check-circle-fill";

  return (
    <div
      className={`alert ${clase} alert-dismissible d-flex align-items-center gap-2`}
      role={esError ? "alert" : "status"}
    >
      <i className={`bi ${icono}`} aria-hidden="true"></i>
      <span>{texto}</span>
      <button type="button" className="btn-close" aria-label="Cerrar aviso"
        onClick={onCerrar}></button>
    </div>
  );
}

export default Aviso;