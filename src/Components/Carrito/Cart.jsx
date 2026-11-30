import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import Style from "./Cart.module.css";

const Cart = () => {
  const { cart, eliminarItem, clearCart, getTotalCart } = useCart();

  if (cart.length === 0) {
    return (
      <section className="pagina">
        <h1 className="pagina-titulo">El carrito está vacío</h1>
        <p className="estado">Agrega productos para continuar la compra.</p>
        <Link to="/productos" className="btn">Ver productos</Link>
      </section>
    );
  }

  return (
    <section className="pagina">
      <h1 className="pagina-titulo">Carrito de Compras</h1>

      <ul className={Style.lista}>
        {cart.map((item) => (
          <li key={item.id} className={Style.item}>
            {item.imagen && <img className={Style.miniatura} src={item.imagen} alt={item.nombre} />}
            <div className={Style.info}>
              <h4>{item.nombre}</h4>
              <p>Cantidad: {item.cantidad}</p>
              <p>Precio unitario: ${item.precio}</p>
            </div>
            <p className={Style.subtotal}>${item.precio * item.cantidad}</p>
            <button
              className={`btn-secundario ${Style.quitar}`}
              onClick={() => eliminarItem(item.id)}
              aria-label={`Quitar ${item.nombre}`}
            >
              X
            </button>
          </li>
        ))}
      </ul>

      <div className={Style.resumen}>
        <h3>Total a pagar: ${getTotalCart()}</h3>
        <div className={Style.acciones}>
          <button className="btn-secundario" onClick={clearCart}>Vaciar Carrito</button>
          <Link to="/" className="btn" onClick={() => alert("Gracias por comprar")}>
            Finalizar Compra
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Cart;
