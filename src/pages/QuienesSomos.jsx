import { useNavigate } from "react-router-dom";
import "../css/QuienesSomos.css";
import heroBg from "../assets/simboloReciclaje1.jpg";
import vision from "../assets/vision.png";
import mision from "../assets/mision.jpg";
import melany from "../assets/melany.png";
import sharif from "../assets/sharif.png";
import ivan from "../assets/ivan.png";
import fondoOscuro from "../assets/fondoOscuro.png";
import iconInstagram from "../assets/icono-instagram.png";
import iconWhatsapp from "../assets/icon-whatsapp.png";
import iconX from "../assets/icon-x.png";
import iconYoutube from "../assets/icon-youtube.png";
import cerrado from "../assets/icons-cerrado.png";
import publicidad from "../assets/icons-publicidad.png";
import saas from "../assets/icons-saas.png";
import usuarios from "../assets/icons-usuarios.png";

const sociales = [
  { icon: iconInstagram, label: "Instagram", href: "#" },
  { icon: iconWhatsapp, label: "WhatsApp", href: "#" },
  { icon: iconX, label: "X", href: "#" },
  { icon: iconYoutube, label: "YouTube", href: "#" },
];

const equipo = [
  {
    nombre: "Sharif García Toledo",
    rol: "Product Owner / Developer",
    foto: sharif,
    descripcion:
      "Representa los intereses de los usuarios del campus. Toma decisiones sobre funcionalidades y valida que los incrementos cumplan los requerimientos.",
    sociales,
  },
  {
    nombre: "Melany Alzate Rojas",
    rol: "Product Manager /Developer",
    foto: melany,
    descripcion:
      "Desarrolla las funcionalidades del sistema. Participa en el diseño técnico, implementación, pruebas y corrección de errores.",
    sociales,
  },
  {
    nombre: "Ivan Arias Rivera",
    rol: "Developer",
    foto: ivan,
    descripcion:
      "Conocimientos en desarrollo web (frontend y backend), bases de datos, control de versiones, pruebas de software y despliegue.",
    sociales,
  },
];

const modelo = [
  {
    icon: saas,
    titulo: "Distribución SaaS",
    desc: "Accesible desde cualquier navegador sin instalación. Alojado en la nube para disponibilidad continua de la comunidad universitaria.",
  },
  {
    icon: usuarios,
    titulo: "Público B2C",
    desc: "Dirigido directamente a estudiantes, docentes y personal administrativo de la Universidad Popular del Cesar.",
  },
  {
    icon: cerrado,
    titulo: "Código Propietario",
    desc: "El código fuente es propiedad del equipo de desarrollo. En proyección futura podría licenciarse a otras instituciones educativas.",
  },
  {
    icon: publicidad,
    titulo: "Modelo de Ingresos",
    desc: "Fase actual: financiamiento institucional sin ánimo de lucro. Proyección: espacios publicitarios dirigidos a aliados del campus y empresas de Valledupar.",
  },
];

export default function QuienesSomos() {
  const navigate = useNavigate();

  return (
    <div className="qs">
      {/* ── HERO ── */}
      <section
        className="qs__hero"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="qs__hero-overlay" />
        <div className="qs__hero-content">
          <span className="qs__badge">Universidad Popular del Cesar</span>
          <h1 className="qs__hero-title">Conoce CircLoop</h1>
          <p className="qs__hero-desc">
            Un sistema web de devolución y recompensa que promueve la correcta
            separación y entrega de residuos reciclables en la comunidad
            universitaria de Valledupar.
          </p>
        </div>
      </section>

      {/* ── EL PROBLEMA ── */}
      <section className="qs__problema">
        <div className="qs__container">
          <div className="qs__problema-inner">
            <div className="qs__problema-text">
              <p className="qs__eyebrow">¿Por qué existe CircLoop?</p>
              <h2 className="qs__section-title">
                El problema que queremos resolver
              </h2>
              <p className="qs__para">
                La gestión de los residuos sólidos constituye un desafío
                ambiental persistente en Colombia. En 2020 el país disponía
                aproximadamente 32.580 toneladas de residuos sólidos por día,
                mientras que para 2023 la tasa nacional de reciclaje no superaba
                el 10,5%.
              </p>
              <p className="qs__para">
                Esta situación se reproduce en la Universidad Popular del Cesar,
                donde se generan diariamente residuos provenientes de
                actividades académicas, administrativas y de bienestar
                estudiantil. Aunque la institución cuenta con infraestructura
                física para la disposición de residuos, no se evidencia una
                práctica sistemática de separación en la fuente por parte de la
                comunidad universitaria.
              </p>
              <p className="qs__para">
                Entre los factores identificados están el desconocimiento sobre
                la clasificación adecuada de residuos, la baja apropiación de
                prácticas ambientales y la inexistencia de mecanismos formales
                de seguimiento que permitan registrar la entrega de materiales
                reciclables dentro del campus.
              </p>
            </div>
            <div className="qs__problema-stats">
              <div className="qs__stat-card">
                <span className="qs__stat-value">32.580</span>
                <span className="qs__stat-unit">ton/día</span>
                <p className="qs__stat-label">
                  de residuos sólidos generados en Colombia (2020)
                </p>
              </div>
              <div className="qs__stat-card">
                <span className="qs__stat-value">10,5%</span>
                <span className="qs__stat-unit"></span>
                <p className="qs__stat-label">
                  tasa nacional de reciclaje en Colombia (2023)
                </p>
              </div>
              <div className="qs__stat-card qs__stat-card--green">
                <span className="qs__stat-value">CircLoop</span>
                <p className="qs__stat-label">
                  la solución digital para cambiar esta realidad en la UPC
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISIÓN Y VISIÓN ── */}
      <section className="qs__mv">
        {/* Bloque Misión: texto izquierda · imagen derecha */}
        <div className="qs__mv-bloque">
          <div className="qs__mv-row">
            <div className="qs__mv-text">
              <span className="qs__mv-tag">Misión</span>
              <h3 className="qs__mv-heading">
                Promover la cultura ambiental desde adentro
              </h3>
              <p className="qs__mv-body">
                Desarrollar un sistema web de devolución y recompensa que
                promueva la correcta separación y entrega de residuos
                reciclables, vinculando a estudiantes, docentes y personal
                administrativo mediante <strong>incentivos canjeables</strong> y
                mecanismos de seguimiento formales que fortalezcan la cultura
                ambiental dentro del campus.
              </p>
            </div>
            <div className="qs__mv-img" aria-hidden="true">
              <img
                className="qs__mv-placeholder"
                src={mision}
                alt="Misión CircLoop"
              />
            </div>
          </div>
        </div>

        {/* Bloque Visión: imagen izquierda · texto derecha */}
        <div className="qs__mv-bloque qs__mv-bloque--alt">
          <div className="qs__mv-row qs__mv-row--alt">
            <div className="qs__mv-img" aria-hidden="true">
              <img
                className="qs__mv-placeholder"
                src={vision}
                alt="Visión CircLoop"
              />
            </div>
            <div className="qs__mv-text">
              <span className="qs__mv-tag qs__mv-tag--dark">Visión</span>
              <h3 className="qs__mv-heading">
                La plataforma de referencia en reciclaje universitario
              </h3>
              <p className="qs__mv-body">
                Expandir el modelo CircLoop a otras instituciones educativas del
                país y contribuir activamente a la transición hacia una{" "}
                <strong>economía circular sostenible</strong>, donde cada
                residuo se convierta en un recurso y cada estudiante en un{" "}
                <strong>agente de cambio ambiental</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EQUIPO ── */}
      <section className="qs__equipo">
        <div className="qs__container">
          <p className="qs__eyebrow">Las personas detrás del proyecto</p>
          <h2 className="qs__section-title">Nuestro equipo</h2>
          <p className="qs__section-sub">
            Estudiantes de Ingeniería de Software de la Universidad Popular del
            Cesar
          </p>
          <div className="qs__equipo-grid">
            {equipo.map((m) => (
              <div className="qs__profile-card" key={m.nombre}>
                <div className="qs__profile-cover">
                  <div className="qs__profile-avatar">
                    <img src={m.foto} alt={m.nombre} />
                    <span className="qs__profile-initials">{m.iniciales}</span>
                  </div>
                </div>
                <div className="qs__profile-body">
                  <h3 className="qs__profile-name">{m.nombre}</h3>
                  <span className="qs__profile-role">{m.rol}</span>
                  <p className="qs__profile-desc">{m.descripcion}</p>
                  <div className="qs__profile-socials">
                    {m.sociales.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        className="qs__profile-social-link"
                        aria-label={s.label}
                      >
                        <img src={s.icon} alt={s.label} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODELO DE NEGOCIO ── */}
      <section
        className="qs__modelo"
        style={{ backgroundImage: `url(${fondoOscuro})` }}
      >
        <div className="qs__container">
          <p className="qs__eyebrow">¿Cómo opera CircLoop?</p>
          <h2 className="qs__section-title">Modelo de negocio</h2>
          <div className="qs__modelo-grid">
            {modelo.map((m) => (
              <div className="qs__modelo-card" key={m.titulo}>
                <div>
                  <img src={m.icon} alt={m.title} />
                </div>

                <h3 className="qs__modelo-titulo">{m.titulo}</h3>
                <p className="qs__modelo-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="qs__cta">
        <div className="qs__container qs__cta-inner">
          <div>
            <h2 className="qs__cta-title">¿Listo para ser parte del cambio?</h2>
            <p className="qs__cta-desc">
              Únete a la comunidad CircLoop y empieza a reciclar, acumular
              puntos y transformar el campus de la Universidad Popular del
              Cesar.
            </p>
          </div>
          <button className="qs__btn-cta" onClick={() => navigate("/")}>
            Explorar CircLoop →
          </button>
        </div>
      </section>
    </div>
  );
}
