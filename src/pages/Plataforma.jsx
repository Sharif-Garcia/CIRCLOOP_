import { useNavigate } from "react-router-dom";
import "../css/Plataforma.css";
import heroBg from "../assets/simboloReciclaje1.jpg";
import fondo from "../assets/fondo.png";
import autenticancion from "../assets/icons-seguridad.png";
import multiplataforma from "../assets/icons-multiplataforma.png";
import estadistica from "../assets/icons-estadistica.png";
import canje from "../assets/icons-canje.png";
import trofeo from "../assets/icons-trofeo.png";
import reciclar from "../assets/icons-reciclar.png";
import comunidad from "../assets/comunidadUniversitaria.png";
import operador from "../assets/operador.png";
import puntoCanje from "../assets/puntoCanje.png";
import admin from "../assets/admin.png";
import materiales from "../assets/materiales.png";
import modulo from "../assets/modulo.png";
import rol from "../assets/roles.png";
import gamificacion from "../assets/gamificacion.png";
const roles = [
  {
    colorClass: "green",
    icon: comunidad,
    tag: "Comunidad",
    titulo: "Comunidad Universitaria",
    subtitulo: "Estudiantes, docentes y personal administrativo",
    funciones: [
      "Registrarse con correo institucional",
      "Acumular puntos por entregas de reciclaje",
      "Explorar y canjear recompensas",
      "Ver historial y ranking personal",
    ],
  },
  {
    colorClass: "forest",
    icon: operador,
    tag: "Operador",
    titulo: "Operador de Acopio",
    subtitulo: "Responsable del punto de recolección",
    funciones: [
      "Verificar la identidad del reciclador",
      "Registrar entregas y tipo de material",
      "El sistema asigna puntos automáticamente",
      "Consultar historial de entregas registradas",
    ],
  },
  {
    colorClass: "sage",
    icon: puntoCanje,
    tag: "Canje",
    titulo: "Punto de Canje",
    subtitulo: "Gestiona las recompensas del campus",
    funciones: [
      "Gestionar el catálogo de recompensas",
      "Verificar puntos e identidad del usuario",
      "Registrar canjes con descuento automático",
      "Consultar historial de canjes realizados",
    ],
  },
  {
    colorClass: "deep",
    icon: admin,
    tag: "Admin",
    titulo: "Administrador",
    subtitulo: "Supervisión y configuración del sistema",
    funciones: [
      "Gestionar usuarios, roles y permisos",
      "Configurar equivalencias de puntos por material",
      "Administrar insignias y niveles de gamificación",
      "Generar reportes y métricas globales",
    ],
  },
];

const modulos = [
  {
    idx: 1,
    icon: autenticancion,
    titulo: "Autenticación",
    desc: "Registro con correo institucional, inicio de sesión seguro y control de acceso basado en roles (RBAC).",
  },
  {
    idx: 2,
    icon: reciclar,
    titulo: "Registro de Reciclaje",
    desc: "El operador verifica al usuario, selecciona el material y registra el peso. Los puntos se asignan automáticamente.",
  },
  {
    idx: 3,
    icon: canje,
    titulo: "Puntos y Canje",
    desc: "Billetera virtual de puntos por usuario. Catálogo gestionado por el punto de canje con descuento automático.",
  },
  {
    idx: 4,
    icon: trofeo,
    titulo: "Gamificación",
    desc: "Niveles con ascenso automático, insignias por misiones cumplidas y ranking de recicladores activos del campus.",
  },
  {
    idx: 5,
    icon: estadistica,
    titulo: "Reportes y Estadísticas",
    desc: "Panel de control con participación, residuos reciclados, puntos otorgados y actividad por operador.",
  },
  {
    idx: 6,
    icon: multiplataforma,
    titulo: "Multiplataforma",
    desc: "Accesible desde cualquier dispositivo y navegador moderno sin instalación. Diseño mobile-first.",
  },
];

const niveles = [
  {
    nivel: "1",
    nombre: "Reciclador Inicial",
    pts: "0 – 199 pts",
    color: "#9ca3af",
  },
  {
    nivel: "2",
    nombre: "Reciclador Activo",
    pts: "200 – 499 pts",
    color: "#66bb6a",
  },
  {
    nivel: "3",
    nombre: "Reciclador Comprometido",
    pts: "500 – 999 pts",
    color: "#43a047",
  },
  {
    nivel: "4",
    nombre: "Reciclador Experto",
    pts: "1.000 – 1.999 pts",
    color: "#2e7d32",
  },
  {
    nivel: "5",
    nombre: "Guardián del Campus",
    pts: "2.000+ pts",
    color: "#1b5e20",
  },
];

const insignias = [
  {
    icon: "🌱",
    nombre: "Primera entrega",
    desc: "Realiza tu primera entrega de reciclaje",
  },
  {
    icon: "🔥",
    nombre: "Racha de 7 días",
    desc: "Recicla 7 días consecutivos",
  },
  {
    icon: "♻️",
    nombre: "10 kg reciclados",
    desc: "Acumula 10 kg de material reciclado",
  },
  { icon: "🏆", nombre: "Top 3 ranking", desc: "Aparece en el top 3 semanal" },
  {
    icon: "🌍",
    nombre: "Embajador verde",
    desc: "Recicla los 5 tipos de material",
  },
  { icon: "⭐", nombre: "100 canjes", desc: "Realiza 100 canjes en total" },
];

const miniStats = [
  { idx: 1, icon: materiales, val: "5", lbl: "Tipos de material reciclable" },
  { idx: 2, icon: rol, val: "4", lbl: "Roles del sistema" },
  { idx: 3, icon: gamificacion, val: "5", lbl: "Niveles de gamificación" },
  { idx: 4, icon: modulo, val: "6", lbl: "Módulos del sistema" },
];

export default function Plataforma() {
  const navigate = useNavigate();

  return (
    <div className="pl">
      {/* ── HERO ── */}
      <section
        className="pl__hero"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="pl__hero-overlay" />
        <div className="pl__hero-content">
          <span className="pl__badge">Sistema Web SDR</span>
          <h1 className="pl__hero-title">
            Descubre la plataforma
            <br />
            CircLoop
          </h1>
          <p className="pl__hero-desc">
            Un sistema completo de devolución y recompensa que conecta a toda la
            comunidad universitaria en torno al reciclaje — con puntos, canjes,
            gamificación y reportes en tiempo real.
          </p>
          <div className="pl__hero-actions">
            <button
              className="pl__btn-primary"
              onClick={() => navigate("/registro")}
            >
              Registrarse gratis →
            </button>
            <button
              className="pl__btn-ghost"
              onClick={() => navigate("/quienes-somos")}
            >
              Conocer el equipo
            </button>
          </div>
        </div>
      </section>

      {/* ── ¿QUÉ ES CIRCLOOP? ── */}
      <section className="pl__resumen">
        <div className="pl__container">
          <div className="pl__resumen-inner">
            <div className="pl__resumen-text">
              <p className="pl__eyebrow">¿Qué es CircLoop?</p>
              <h2 className="pl__section-title left">
                Una plataforma diseñada para transformar el campus
              </h2>
              <p className="pl__para">
                CircLoop es un sistema web de devolución y recompensa (SDR)
                desarrollado para la Universidad Popular del Cesar. Permite
                registrar entregas de residuos reciclables, acumular puntos y
                canjearlos por beneficios exclusivos dentro del campus
                universitario.
              </p>
              <p className="pl__para">
                El sistema conecta a cuatro actores clave: la comunidad
                universitaria que recicla, los operadores que registran las
                entregas, los puntos de canje que gestionan las recompensas y
                los administradores que configuran y supervisan todo el proceso.
              </p>
            </div>
            <div className="pl__resumen-cards">
              {miniStats.map((s) => (
                <div className="pl__mini-card" key={s.idx}>
                  <div
                    className={`pl__mini-icon-box pl__mini-icon-box--${s.idx}`}
                  >
                    <img src={s.icon} alt={s.title} />
                  </div>
                  <span className="pl__mini-val">{s.val}</span>
                  <span className="pl__mini-lbl">{s.lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ¿QUIÉN PUEDE USAR CIRCLOOP? ── */}
      <section className="pl__roles">
        <div className="pl__container">
          <p className="pl__eyebrow center">¿Quién puede usar CircLoop?</p>
          <h2 className="pl__section-title">Roles del sistema</h2>
          <p className="pl__section-sub">
            Cada actor tiene una vista y permisos propios dentro de la
            plataforma.
          </p>
          <div className="pl__roles-grid">
            {roles.map((r) => (
              <div
                className={`pl__rol-card pl__rol-card--${r.colorClass}`}
                key={r.titulo}
              >
                <div className="pl__rol-placeholder">
                  <img src={r.icon} alt={r.title} />
                </div>
                <div className="pl__rol-body">
                  <span className="pl__rol-tag">{r.tag}</span>
                  <h3 className="pl__rol-titulo">{r.titulo}</h3>
                  <p className="pl__rol-sub">{r.subtitulo}</p>
                  <ul className="pl__rol-list">
                    {r.funciones.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUNCIONALIDADES ── */}
      <section
        className="pl__modulos"
        style={{ backgroundImage: `url(${fondo})` }}
      >
        <div className="pl__container">
          <p className="pl__eyebrow center">Funcionalidades</p>
          <h2 className="pl__section-title">Módulos del sistema</h2>
          <p className="pl__section-sub pl__section-sub--light"></p>
          <div className="pl__modulos-grid">
            {modulos.map((m) => (
              <div className="pl__modulo-card" key={m.titulo}>
                <span className="pl__modulo-num">
                  {String(m.idx).padStart(2, "0")}
                </span>
                <div
                  className={`pl__modulo-float-icon pl__modulo-float-icon--${m.idx}`}
                >
                  <div className="pl__modulo-float-inner" />
                  <img src={m.icon} alt={m.title} />
                </div>
                <div className="pl__modulo-content">
                  <h3 className="pl__modulo-titulo">{m.titulo}</h3>
                  <p className="pl__modulo-desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MÁS QUE PUNTOS ── */}
      <section className="pl__gamif">
        <div className="pl__container">
          <p className="pl__eyebrow center">Más que puntos</p>
          <h2 className="pl__section-title">Sistema de gamificación</h2>
          <p className="pl__section-sub pl__section-sub--light">
            Reciclar tiene recompensas reales. Sube de nivel, gana insignias y
            compite en el ranking del campus.
          </p>

          <div className="pl__gamif-grid">
            {/* Niveles */}
            <div className="pl__gamif-box">
              <h3 className="pl__gamif-box-title">Niveles</h3>
              <div className="pl__niveles">
                {niveles.map((n) => (
                  <div className="pl__nivel-row" key={n.nivel}>
                    <div
                      className="pl__nivel-badge"
                      style={{ background: n.color }}
                    >
                      {n.nivel}
                    </div>
                    <div className="pl__nivel-info">
                      <span className="pl__nivel-nombre">{n.nombre}</span>
                      <span className="pl__nivel-pts">{n.pts}</span>
                    </div>
                    <div className="pl__nivel-bar-bg">
                      <div
                        className="pl__nivel-bar-fill"
                        style={{
                          background: n.color,
                          width: `${20 * parseInt(n.nivel)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insignias */}
            <div className="pl__gamif-box">
              <h3 className="pl__gamif-box-title">Insignias</h3>
              <div className="pl__insignias-grid">
                {insignias.map((ins) => (
                  <div className="pl__insignia-card" key={ins.nombre}>
                    <span className="pl__insignia-icon">{ins.icon}</span>
                    <span className="pl__insignia-nombre">{ins.nombre}</span>
                    <span className="pl__insignia-desc">{ins.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pl__cta">
        <div className="pl__container pl__cta-inner">
          <div>
            <h2 className="pl__cta-title">¿Listo para empezar a reciclar?</h2>
            <p className="pl__cta-desc">
              Regístrate gratis con tu correo institucional y recibe 50 puntos
              de bienvenida.
            </p>
          </div>
          <div className="pl__cta-btns">
            <button
              className="pl__btn-white"
              onClick={() => navigate("/registro")}
            >
              Registrarse gratis →
            </button>
            <button
              className="pl__btn-ghost-white"
              onClick={() => navigate("/educacion")}
            >
              Probar escáner IA
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
