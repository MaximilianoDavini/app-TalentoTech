import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import MostrarProductos from "./MostrarProductos";
import Style from "./Productos.module.css";

const ProductosFirebase = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function obtenerProductos() {
      try {
        const resp = await getDocs(collection(db, "productos"));
        setProductos(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
      } catch (err) {
        console.log("Error al traer los productos:", err);
        setError("No se pudieron cargar los productos.");
      } finally {
        setCargando(false);
      }
    }

    obtenerProductos();
  }, []);

  if (cargando) return <p className="estado">Cargando productos...</p>;
  if (error) return <p className="estado">{error}</p>;

  return (
    <section className="pagina">
      <h1 className="pagina-titulo">Productos</h1>
      <div className={Style.grilla}>
        {productos.map((prod) => (
          <MostrarProductos
            key={prod.id}
            id={prod.id}
            nombre={prod.nombre}
            detalle={prod.detalle}
            stock={prod.stock}
            imagen={prod.imagen}
            precio={prod.precio}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductosFirebase;
