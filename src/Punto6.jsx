function SaludoUsuario({ mensaje, nombre }) {
  return <p>{mensaje}, {nombre}</p>;
}

function Punto6() {
  return (
    <div>
      <h2>Punto 6</h2>

      <SaludoUsuario mensaje="Hola" nombre="Marlon" />
      <SaludoUsuario mensaje="Bienvenido" nombre="Carlos" />
      <SaludoUsuario mensaje="Buenos días" nombre="Ana" />

    </div>
  );
}

export default Punto6;
