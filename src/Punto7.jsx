function Perfil({ nombre, edad, ciudad }) {
  return (
    <div>
      <p>Nombre: {nombre}</p>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad ? ciudad : "Ciudad no registrada"}</p>
    </div>
  );
}

function Punto7() {
  return (
    <div>
      <h2>Punto 7</h2>

      <Perfil nombre="Marlon" edad={22} ciudad="Piendamó" />
      <Perfil nombre="Luis" edad={30} ciudad="" />

    </div>
  );
}

export default Punto7;
