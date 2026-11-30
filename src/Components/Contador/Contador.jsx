import Style from "./Contador.module.css";

function Contador({ cantidad, setCantidad, stock }) {
  return (
    <div className={Style.contador}>
      <button
        type="button"
        aria-label="Quitar una unidad"
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad <= 0}
      >
        −
      </button>
      <span className={Style.valor} aria-live="polite">{cantidad}</span>
      <button
        type="button"
        aria-label="Agregar una unidad"
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad >= stock}
      >
        +
      </button>
    </div>
  );
}

export default Contador;
