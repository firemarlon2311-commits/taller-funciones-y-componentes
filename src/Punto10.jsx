function Punto10() {

  const usuarios = [
    { id: 1, nombre: "alexandra", edad: 40, activo: true },
    { id: 2, nombre: "", edad: 17, activo: true },
    { id: 3, nombre: "felipe", edad: 19, activo: false }
  ];

  function puedeVerDetalle(usuario) {
    return usuario.activo && usuario.edad >= 18;
  }

  return (
    <div>
      <h2>Punto 10</h2>

      {usuarios.map(usuario => (
        <div key={usuario.id}>
          <p>Nombre: {usuario.nombre || "Nombre no disponible"}</p>
          <p>Edad: {usuario.edad}</p>
          <p>Estado: {usuario.activo ? "Activo" : "Inactivo"}</p>

          {puedeVerDetalle(usuario) && (
            <button>Ver detalle</button>
          )}
        </div>
      ))}

    </div>
  );
}

export default Punto10;
