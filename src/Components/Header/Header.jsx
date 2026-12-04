import React from "react";
import { NavLink } from "react-router-dom";
import Style from "./Header.module.css";
import { useCart } from "../../Context/CartContext";

function Header() {
  const { getCantidadCart } = useCart();
  const totalItems = getCantidadCart();

  const claseLink = ({ isActive }) =>
    isActive ? `${Style.link} ${Style.activo}` : Style.link;

  return (
    <header className={Style.headerStyle}>
      <p className={Style.logoHeader}>MUNDO IMPRESORAS</p>
      <nav className={Style.nav} aria-label="Principal">
        <ul className={Style.lista}>
          <li><NavLink to="/" end className={claseLink}>INICIO</NavLink></li>
          <li><NavLink to="/productos" className={claseLink}>PRODUCTOS</NavLink></li>
          <li><NavLink to="/contacto" className={claseLink}>CONTACTO</NavLink></li>
          <li><NavLink to="/equipo" className={claseLink}>NOSOTROS</NavLink></li>
          <li>
            <NavLink to="/carrito" className={claseLink}>
              CARRITO 🛒
              {totalItems > 0 && <span className={Style.badge}>{totalItems}</span>}
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
