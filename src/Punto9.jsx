function Punto9() {

  const notificaciones = ["Mensaje nuevo", "Actualización disponible"];
  const mostrarNotificaciones = true;

  return (
    <div>
      <h2>Punto 9</h2>

      {mostrarNotificaciones && notificaciones.length > 0 ? (
        <ul>
          {notificaciones.map((noti, index) => (
            <li key={index}>{noti}</li>
          ))}
        </ul>
      ) : (
        <p>No hay notificaciones</p>
      )}

    </div>
  );
}

export default Punto9;
