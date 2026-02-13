function Punto8() {

  const logueado = true;
  const rol = "admin";

  return (
    <div>
      <h2>Punto 8</h2>

      <p>
        {!logueado
          ? "Inicie sesión"
          : rol === "admin"
            ? "Panel Admin"
            : "Panel Usuario"}
      </p>

    </div>
  );
}

export default Punto8;
