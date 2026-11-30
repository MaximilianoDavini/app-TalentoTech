import React from "react";
import { Link } from "react-router-dom";
import Style from "./Inicio.module.css";

function Inicio() {
  return (
    <section className={Style.inicioCss}>
      <h1 className={Style.titulo}>Bienvenidos a MUNDO IMPRESORAS</h1>
      <p className={Style.texto}>
        Aquí encontraras impresoras de primera marca y de la mejor calidad,
        precio y beneficios.
      </p>
      <div className={Style.acciones}>
        <Link to="/productos" className="btn">Ver productos</Link>
        <Link to="/contacto" className="btn btn-secundario">Contacto</Link>
      </div>
    </section>
  );
}

export default Inicio;
