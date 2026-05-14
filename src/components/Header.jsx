import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [eduOpen, setEduOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const darkBgRoutes = ["/", "/scanner", "/aprende", "/plataforma", "/quienes-somos"];
  const forceScrolled = !darkBgRoutes.includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Navegación ──
  function handleNavQuienesSomos() {
    navigate("/quienes-somos");
    setMenuOpen(false);
  }
  function handleNavPlataforma() {
    navigate("/plataforma");
    setMenuOpen(false);
  }
  function handleNavScanner() {
    navigate("/scanner");
    setEduOpen(false);
    setMenuOpen(false);
  }
  function handleNavAprende() {
    navigate("/aprende");
    setEduOpen(false);
    setMenuOpen(false);
  }
  function handleLogo() {
    navigate("/");
    setMenuOpen(false);
  }

  // ── Legal dropdown ──
  function handleTerminos() {
    navigate("/terminos");
    setLegalOpen(false);
    setMenuOpen(false);
  }
  function handlePrivacidad() {
    navigate("/privacidad");
    setLegalOpen(false);
    setMenuOpen(false);
  }
  function handleSoporte() {
    navigate("/soporte");
    setLegalOpen(false);
    setMenuOpen(false);
  }

  // ── Auth ──
  function handleIniciarSesion() {
    navigate("/login");
    setMenuOpen(false);
  }
  function handleRegistrarse() {
    navigate("/registro");
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }
  function toggleLegal() {
    setLegalOpen((prev) => !prev);
    setEduOpen(false);
  }
  function toggleEdu() {
    setEduOpen((prev) => !prev);
    setLegalOpen(false);
  }

  return (
    <header
      className={`header ${scrolled || forceScrolled ? "header--scrolled" : ""}`}
    >
      <div className="header__inner">
        {/* Logo */}
        <button className="header__logo" onClick={handleLogo}>
          <span className="header__logo-icon">♻️</span>
          <span className="header__logo-text">CircLoop</span>
        </button>

        {/* Nav desktop */}
        <nav className="header__nav" aria-label="Navegación principal">
          <button className="nav-link" onClick={handleNavPlataforma}>
            Plataforma
          </button>
          <button className="nav-link" onClick={handleNavQuienesSomos}>
            ¿Quiénes somos?
          </button>

          {/* Educación dropdown */}
          <div className="nav-dropdown">
            <button
              className={`nav-link nav-link--dropdown ${eduOpen ? "nav-link--active" : ""}`}
              onClick={toggleEdu}
              aria-haspopup="true"
              aria-expanded={eduOpen}
            >
              Educación{" "}
              <span className={`nav-dropdown__arrow ${eduOpen ? "open" : ""}`}>
                ▾
              </span>
            </button>
            {eduOpen && (
              <div className="nav-dropdown__menu">
                <button
                  className="nav-dropdown__item"
                  onClick={handleNavScanner}
                >
                  Scanner IA
                </button>
                <button
                  className="nav-dropdown__item"
                  onClick={handleNavAprende}
                >
                  Aprende
                </button>
              </div>
            )}
          </div>

          {/* Legal dropdown */}
          <div className="nav-dropdown">
            <button
              className={`nav-link nav-link--dropdown ${legalOpen ? "nav-link--active" : ""}`}
              onClick={toggleLegal}
              aria-haspopup="true"
              aria-expanded={legalOpen}
            >
              Legal{" "}
              <span
                className={`nav-dropdown__arrow ${legalOpen ? "open" : ""}`}
              >
                ▾
              </span>
            </button>
            {legalOpen && (
              <div className="nav-dropdown__menu">
                <button className="nav-dropdown__item" onClick={handleTerminos}>
                  Términos de Servicio
                </button>
                <button
                  className="nav-dropdown__item"
                  onClick={handlePrivacidad}
                >
                  Política de Privacidad
                </button>
                <button className="nav-dropdown__item" onClick={handleSoporte}>
                  Soporte
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Auth buttons */}
        <div className="header__auth">
          <button
            className="btn-header btn-header--ghost"
            onClick={handleIniciarSesion}
          >
            Iniciar Sesión
          </button>
          <button
            className="btn-header btn-header--primary"
            onClick={handleRegistrarse}
          >
            Registrarse
          </button>
        </div>

        {/* Hamburger */}
        <button
          className={`header__hamburger ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="header__mobile-menu">
          <button className="nav-link-mobile" onClick={handleNavPlataforma}>
            Plataforma
          </button>
          <button className="nav-link-mobile" onClick={handleNavQuienesSomos}>
            ¿Quiénes somos?
          </button>
          <button className="nav-link-mobile" onClick={handleNavScanner}>
            Scanner IA
          </button>
          <button className="nav-link-mobile" onClick={handleNavAprende}>
            Aprende
          </button>
          <button className="nav-link-mobile" onClick={handleTerminos}>
            Términos de Servicio
          </button>
          <button className="nav-link-mobile" onClick={handlePrivacidad}>
            Política de Privacidad
          </button>
          <hr className="mobile-divider" />
          <button
            className="btn-header btn-header--ghost btn-header--full"
            onClick={handleIniciarSesion}
          >
            Iniciar Sesión
          </button>
          <button
            className="btn-header btn-header--primary btn-header--full"
            onClick={handleRegistrarse}
          >
            Registrarse
          </button>
        </div>
      )}
    </header>
  );
}
