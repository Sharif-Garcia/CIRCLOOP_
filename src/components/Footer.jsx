import { useNavigate } from "react-router-dom";
import "../css/footer.css";
import iconInstagram from "../assets/icono-instagram.png";
import iconX from "../assets/icon-x.png";
import iconYoutube from "../assets/icon-youtube.png";
import iconWhatsApp from "../assets/icon-whatsapp.png";

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  function handleNavPlataforma() {
    navigate("/plataforma");
  }
  function handleNavQuienesSomos() {
    navigate("/quienes-somos");
  }
  function handleNavIAEducativa() {
    navigate("/scanner");
  }
  function handleNavAprende() {
    navigate("/aprende");
  }
  function handleTerminos() {
    navigate("/terminos");
  }
  function handlePrivacidad() {
    navigate("/privacidad");
  }
  function handleSoporte() {
    navigate("/soporte");
  }

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* ── TOP ── */}
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <button className="footer__logo" onClick={() => navigate("/")}>
              <span className="footer__logo-icon">♻️</span>
              <span className="footer__logo-text">CircLoop</span>
            </button>
            <p className="footer__tagline">
              Impulsando la economía circular en el campus universitario a
              través de tecnología e incentivos.
            </p>
            <div className="footer__social">
              <a
                href="https://instagram.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                <img src={iconInstagram} alt="Instagram" width={24} />
              </a>
              <a
                href="https://twitter.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                <img src={iconX} alt="Twitter" width={24} />
              </a>
              <a
                href="https://youtube.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                <img src={iconYoutube} alt="youtube" width={24} />
              </a>
              <a
                href="https://whatsapp.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                <img src={iconWhatsApp} alt="WhatsApp" width={24} />
              </a>
            </div>
          </div>

          {/* Plataforma */}
          <div className="footer__col">
            <p className="footer__col-title">Plataforma</p>
            <nav className="footer__links">
              <button className="footer__link" onClick={handleNavPlataforma}>
                Plataforma
              </button>
              <button className="footer__link" onClick={handleNavQuienesSomos}>
                ¿Quiénes somos?
              </button>
              <button className="footer__link" onClick={handleNavIAEducativa}>
                IA Educativa
              </button>
              <button className="footer__link" onClick={handleNavAprende}>
                Aprende a reciclar
              </button>
            </nav>
          </div>

          {/* Legal */}
          <div className="footer__col">
            <p className="footer__col-title">Legal</p>
            <nav className="footer__links">
              <button className="footer__link" onClick={handleTerminos}>
                Términos de Servicio
              </button>
              <button className="footer__link" onClick={handlePrivacidad}>
                Política de Privacidad
              </button>
              <button className="footer__link" onClick={handleSoporte}>
                Soporte
              </button>
            </nav>
          </div>
        </div>

        {/* ── BOTTOM ── */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} CircLoop. Todos los derechos reservados.
          </p>
          <p className="footer__upc">Universidad Popular del Cesar 🌿</p>
        </div>
      </div>
    </footer>
  );
}
