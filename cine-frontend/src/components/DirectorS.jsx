//Esta clase se encarga de seleccionar los directores
//que tenemos creados a través de un desplegable

export default function DirectorS({
  directores,
  valor,
  onChange,
  deshabilitado,
}) {
  return (
    <>
      <label htmlFor="director" className="form-label">
        Director
      </label>
      <select
        id="director"
        className="form-select"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        disabled={deshabilitado}
      >
        <option value="">-- Elige un director --</option>
        {/* mapeo la key con el id de Prisma (R8) */}
        {directores.map((d) => (
          <option key={d.id} value={d.id}>
            {d.nombre} {d.apellido}
          </option>
        ))}
      </select>
    </>
  );
}
