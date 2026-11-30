import { useState } from "react";
import Style from "./Favorito.module.css";

function Favorito() {
  const [esFavorito, setEsFavorito] = useState(false);

  return (
    <button
      type="button"
      className={Style.favorito}
      onClick={() => setEsFavorito(!esFavorito)}
      aria-pressed={esFavorito}
      aria-label={esFavorito ? "Quitar de favoritos" : "Marcar como favorito"}
    >
      {esFavorito ? "⭐" : "☆"}
    </button>
  );
}

export default Favorito;
