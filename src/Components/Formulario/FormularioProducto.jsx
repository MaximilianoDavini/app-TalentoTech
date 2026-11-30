import React from "react";
import Style from "./Formulario.module.css";

function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen }) {
  return (
    <section className="pagina">
      <form className={Style.formulario} onSubmit={manejarEnvio}>
        <h2 className={Style.titulo}>Agregar producto nuevo</h2>

        <div className={Style.campo}>
          <label htmlFor="id">Numero del Producto</label>
          <input id="id" type="text" name="id" value={datosForm.id} onChange={manejarCambio} />
        </div>
        <div className={Style.campo}>
          <label htmlFor="nombre">Nombre del Producto</label>
          <input id="nombre" type="text" name="nombre" value={datosForm.nombre} onChange={manejarCambio} />
        </div>
        <div className={Style.campo}>
          <label htmlFor="precio">Precio del Producto</label>
          <input id="precio" type="number" name="precio" value={datosForm.precio} onChange={manejarCambio} />
        </div>
        <div className={Style.campo}>
          <label htmlFor="stock">Stock del Producto</label>
          <input id="stock" type="number" name="stock" value={datosForm.stock} onChange={manejarCambio} />
        </div>
        <div className={Style.campo}>
          <label htmlFor="imagen">Imagen del Producto</label>
          <input id="imagen" type="file" accept="image/*" onChange={manejarCambioImagen} />
        </div>

        <button type="submit">Guardar producto</button>
      </form>
    </section>
  );
}

export default FormularioProducto;
