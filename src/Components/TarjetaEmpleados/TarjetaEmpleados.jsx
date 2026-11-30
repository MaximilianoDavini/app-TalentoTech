import React from "react";
import Style from "./TarjetaEmpleados.module.css";

function TarjetaEmpleados({ nombre, email, puesto, imagen }) {
  return (
    <article className={Style.empleadosCard}>
      <img className={Style.avatar} src={imagen} alt={`Foto de ${nombre}`} />
      <h4 className={Style.nombre}>{nombre}</h4>
      {email && <p className={Style.email}>{email}</p>}
      <p className={Style.puesto}>{puesto}</p>
    </article>
  );
}

export default TarjetaEmpleados;
