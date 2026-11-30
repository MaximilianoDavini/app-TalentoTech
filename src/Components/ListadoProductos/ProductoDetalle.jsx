import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import Contador from "../Contador/Contador";
import { useCart } from "../../Context/CartContext";
import Style from "./Productos.module.css";

const ProductoDetalle = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [cantidad, setCantidad] = useState(0);
  const { addToCart, getCantidadActual } = useCart();

  useEffect(() => {
    async function obtenerProducto() {
      setCargando(true);
      setError(null);
      setCantidad(0);
      try {
        const docRef = doc(db, "productos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ ...docSnap.data(), id: docSnap.id });
        } else {
          setProducto(null);
        }
      } catch (err) {
        console.error("Error al realizar la carga del producto", err);
        setError("No se pudo cargar el producto.");
      } finally {
        setCargando(false);
      }
    }

    obtenerProducto();
  }, [id]);

  if (cargando) return <p className="estado">Cargando info del producto...</p>;
  if (error) return <p className="estado">{error}</p>;
  if (!producto) return <p className="estado">Producto no encontrado...</p>;

  const cantidadActual = getCantidadActual(producto.id);
  const disponible = producto.stock - cantidadActual;

  const handleAddToCart = () => {
    if (cantidad === 0) return;
    addToCart(
      {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        stock: producto.stock,
        imagen: producto.imagen,
      },
      cantidad
    );
    alert(`Agregaste ${cantidad} unidades de ${producto.nombre} al carrito.`);
    setCantidad(0);
  };

  return (
    <section className="pagina">
      <article className={Style.detalle}>
        <img className={Style.detalleImagen} src={producto.imagen} alt={producto.nombre} />
        <div className={Style.detalleInfo}>
          <h1>{producto.nombre}</h1>
          <p className={Style.precio}>${producto.precio}</p>
          <p className={Style.detalleTexto}>{producto.detalle}</p>
          <p className={Style.stock}>Stock disponible: {disponible}</p>
          <p className={Style.enCarrito}>En carrito: {cantidadActual}</p>
          <Contador cantidad={cantidad} setCantidad={setCantidad} stock={disponible} />
          <button onClick={handleAddToCart} disabled={cantidad === 0}>
            Agregar {cantidad} al carrito
          </button>
          <Link to="/productos" className={Style.verDetalle}>← Volver a productos</Link>
        </div>
      </article>
    </section>
  );
};

export default ProductoDetalle;
