import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Productos.module.css";
import Contador from "../Contador/Contador";
import Favorito from "../Favorito/Favorito";
import { useCart } from "../../Context/CartContext";

function MostrarProductos({ id, nombre, detalle, stock, precio, imagen }) {
  const producto = { id, nombre, precio, stock, imagen };
  const [cantidad, setCantidad] = useState(0);
  const { addToCart, getCantidadActual } = useCart();
  const cantidadActual = getCantidadActual(id);
  const disponible = stock - cantidadActual;

  const handleAddToCart = () => {
    if (cantidad === 0) return;
    addToCart(producto, cantidad);
    alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
    setCantidad(0);
  };

  return (
    <article className={styles.productoContainer}>
      <Favorito />
      <img className={styles.imagen} src={imagen} alt={nombre} />
      <h2 className={styles.nombre}>{nombre}</h2>
      <p className={styles.precio}>${precio}</p>
      <p className={styles.detalleTexto}>{detalle}</p>
      <p className={styles.stock}>Stock: {disponible}</p>
      <Link className={styles.verDetalle} to={`/producto/${id}`}>Ver detalle</Link>
      <Contador cantidad={cantidad} setCantidad={setCantidad} stock={disponible} />
      <p className={styles.enCarrito}>En carrito: {cantidadActual}</p>
      <button className={styles.agregar} onClick={handleAddToCart} disabled={cantidad === 0}>
        Agregar {cantidad} al carrito
      </button>
    </article>
  );
}

export default MostrarProductos;
