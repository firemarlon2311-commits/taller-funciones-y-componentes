function Punto2() {

  function calcularEdad(añoNacimiento) {
    const añoActual = 2026;
    return añoActual - añoNacimiento;
  }

  return (
    <div>
      <h2>Punto 2</h2>
      <p>Edad (1998): {calcularEdad(1998)}</p>
      <p>Edad (2005): {calcularEdad(2005)}</p>
      <p>Edad (2010): {calcularEdad(2010)}</p>
    </div>
  );
}

export default Punto2;
