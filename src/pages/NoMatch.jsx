import { Link } from "react-router-dom";
import "../css/NoMatch.css";

const NoMatch = () => {
  return (
    <div className="nomatch">
      <div className="nomatch__inner">
        <div className="nomatch__code">404</div>
        <div className="nomatch__icon">♻️</div>
        <h2 className="nomatch__title">Página no encontrada</h2>
        <p className="nomatch__desc">
          Parece que esta página fue reciclada. No te preocupes, puedes volver
          al inicio y seguir acumulando puntos.
        </p>
        <Link to="/" className="nomatch__link">
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
};

export default NoMatch;
