function Punto3() {

  function mensajeEstado(activo) {
    return activo ? <span>Activo</span> : <span>Inactivo</span>;
  }

  return (
    <div>
      <h2>Punto 3</h2>
      <p>Usuario 1: {mensajeEstado(true)}</p>
      <p>Usuario 2: {mensajeEstado(false)}</p>
    </div>
  );
}

export default Punto3;
