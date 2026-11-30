import Style from "./Footer.module.css";
import TarjetaEmpleadosContainer from "../TarjetaEmpleados/TarjetaEmpleadosContainer";

function Footer() {
  return (
    <footer className={Style.footer}>
      <TarjetaEmpleadosContainer />
      <p className={Style.creditos}>
        Diseño y Desarrollo Web realizado con tecnología ReactJS.<br />
        Curso Talento Tech 2026.<br />
        Maximiliano Davini @ Todos los derecho reservados.<br />
        Copyright 2026
      </p>
    </footer>
  );
}

export default Footer;
