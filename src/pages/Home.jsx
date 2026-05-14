import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Home.css";
import PorqCarousel from "../components/PorqCarousel";
import heroBg from "../assets/UPC.png";
import iconEstudiantes from "../assets/icono-estudiante.png";
import iconToneladas from "../assets/icono-toneladas.png";
import iconCanjes from "../assets/icono-canjes.png";
import iconRegistro from "../assets/icono-registro.png";
import iconEscaneo from "../assets/icono-escaneo.png";
import iconDeposito from "../assets/icon-reciclaje.png";
import iconPuntos from "../assets/icono-puntos.png";
import iconCanjea from "../assets/icono-canjea.png";

function CountUp({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const startTime = performance.now();
    const duration = 1600;
    function update(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(ease * end));
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }, [end]);
  return (
    <>
      {count}
      {suffix}
    </>
  );
}

const modalData = [
  {
    tag: "Acceso gratuito",
    title: "Regístrate en CircLoop",
    desc: "Crear tu cuenta es gratuito y solo necesitas tu correo institucional UPC. En pocos minutos podrás empezar a participar en el programa de reciclaje del campus.",
    items: [
      "Registro con correo institucional @upc.edu.co",
      "Completa tu perfil dentro de la plataforma web",
      "Accede a tu historial y seguimiento de puntos",
      "Participa en el programa de reciclaje del campus",
    ],
  },
  {
    tag: "IA integrada",
    title: "Escanea con inteligencia artificial",
    desc: "Nuestra IA identifica automáticamente el tipo de material que tienes: plástico, papel, vidrio, metal u orgánico. Solo apunta la cámara y el sistema hace el resto.",
    items: [
      "Reconocimiento de materiales en tiempo real",
      "Clasificación automática por tipo de residuo",
      "Disponible 24/7 desde tu celular",
    ],
  },
  {
    tag: "Campus UPC",
    title: "Entrega en el punto de acopio",
    desc: "Lleva tus residuos reciclables al punto de acopio del campus, donde el operador verificará y registrará tu entrega en el sistema.",
    items: [
      "Punto de acopio disponible dentro del campus",
      "Verificación y registro de la entrega por el operador",
      "Clasificación y pesaje de materiales en el momento",
      "Asignación automática de puntos según material y peso",
      "Historial digital de tus aportes disponible en la plataforma",
    ],
  },
  {
    tag: "Recompensas",
    title: "Acumula puntos por reciclar",
    desc: "Cada entrega registrada genera puntos que se acumulan en tu cuenta dentro de CircLoop.",
    items: [
      "Puntos asignados según tipo de material y peso",
      "Seguimiento del saldo de puntos en tu perfil",
      "Participación en campañas de reciclaje del campus",
    ],
  },
  {
    tag: "Beneficios",
    title: "Canjea tus puntos",
    desc: "Los puntos acumulados pueden canjearse por productos o beneficios ofrecidos por los puntos de canjes autorizados en la universidad.",
    items: [
      "Catálogo de recompensas disponible en la plataforma",
      "Canje presencial en los puntos de canjes del campus",
      "Historial de canjes disponible para consulta",
    ],
  },
];

const steps = [
  {
    num: 1,
    img: iconRegistro,
    title: "Regístrate",
    desc: "Crea tu cuenta con tu correo institucional UPC en menos de 2 minutos.",
  },
  {
    num: 2,
    img: iconEscaneo,
    title: "Escanea con IA",
    desc: "Usa nuestra IA para identificar y clasificar tus residuos reciclables.",
  },
  {
    num: 3,
    img: iconDeposito,
    title: "Deposita",
    desc: "Lleva tus materiales a los puntos de acopio autorizados del campus.",
  },
  {
    num: 4,
    img: iconPuntos,
    title: "Gana puntos",
    desc: "Cada kg depositado se convierte automáticamente en puntos en tu billetera.",
  },
  {
    num: 5,
    img: iconCanjea,
    title: "Canjea",
    desc: "Usa tus puntos por productos, descuentos y experiencias exclusivas UPC.",
  },
];

const aprendeCards = [
  {
    icon: "🌱",
    title: "¿Por qué reciclar?",
    desc: "Reduce contaminación y conserva recursos naturales para las futuras generaciones.",
  },
  {
    icon: "📖",
    title: "¿Cómo hacerlo bien?",
    desc: "Separa correctamente cada material y ubica los puntos de acopio del campus.",
  },
  {
    icon: "⭐",
    title: "Beneficios para ti",
    desc: "Acumula puntos, obtén descuentos y accede a beneficios exclusivos UPC.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  // ── Stats ─────────────────────────────────────────────────────────────────
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setStatsVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  // ── Animación de tarjetas del proceso ─────────────────────────────────────
  useEffect(() => {
    const cards = document.querySelectorAll(".process-card");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 100);
          } else {
            e.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" },
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  // ── Transición de fondo: arranca en la sección anterior ──────────────────
  useEffect(() => {
    const processSection = document.querySelector(".process");
    const homeEl = document.querySelector(".home");
    if (!processSection || !homeEl) return;
    const update = () => {
      const vh = window.innerHeight;
      const processBottom = processSection.getBoundingClientRect().bottom;
      // Empieza cuando el fondo de .process está al 85% del viewport (usuario
      // llegando al final de esa sección) y termina cuando baja al 15%.
      const startY = vh * 0.85;
      const endY = vh * 0.15;
      const raw = 1 - (processBottom - endY) / (startY - endY);
      const progress = Math.min(1, Math.max(0, raw));
      homeEl.style.setProperty(
        "--scroll-bg-intensity",
        `${(progress * 100).toFixed(1)}%`,
      );
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  // ── Modal ─────────────────────────────────────────────────────────────────
  const [activeModal, setActiveModal] = useState(null);
  const openModal = (index) => setActiveModal(index);
  const closeModal = () => setActiveModal(null);
  const handleModalBgClick = (e) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <div className="home">
      {/* ── HERO ── */}
      <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero__overlay" />
        <div className="hero__content">
          <span className="hero__badge">UPC Sostenible 2026</span>
          <h1 className="hero__title">
            Recicla, acumula puntos
            <br />y canjea en la UPC
          </h1>
          <p className="hero__desc">
            Únete a la economía circular universitaria. Usa IA para identificar
            materiales, gana beneficios exclusivos y ayuda a nuestro campus a
            ser 100% verde.
          </p>
          <div className="hero__actions">
            <button
              className="btn btn--primary"
              onClick={() => navigate("/registro")}
            >
              Comenzar Ahora →
            </button>
            <button
              className="btn btn--ghost"
              onClick={() => navigate("/plataforma")}
            >
              Saber más
            </button>
          </div>
        </div>
      </section>

      {/* ── ESTADÍSTICAS ── */}
      <section className="stats" ref={statsRef}>
        <div className="container stats__grid">
          <div className="stats__card stats__card--green">
            <div className="stats__icon-wrap stats__icon--green">
              <img
                src={iconEstudiantes}
                alt="Estudiantes"
                className="stats__svg"
              />
            </div>
            <div className="stats__body">
              <p className="stats__value green">
                {statsVisible ? <CountUp end={500} suffix="+" /> : "0"}
              </p>
              <p className="stats__label">Estudiantes Activos</p>
              <div className="stats__bar-bg">
                <div
                  className="stats__bar-fill fill-green"
                  style={{ width: statsVisible ? "72%" : "0%" }}
                />
              </div>
              <span className="stats__trend trend-green">↑ 18% este ciclo</span>
            </div>
          </div>

          <div className="stats__card stats__card--teal">
            <div className="stats__icon-wrap stats__icon--teal">
              <img src={iconToneladas} alt="Reciclaje" className="stats__svg" />
            </div>
            <div className="stats__body">
              <p className="stats__value teal">
                {statsVisible ? <CountUp end={2} suffix=".5T" /> : "0"}
              </p>
              <p className="stats__label">Toneladas Recicladas</p>
              <div className="stats__bar-bg">
                <div
                  className="stats__bar-fill fill-teal"
                  style={{ width: statsVisible ? "58%" : "0%" }}
                />
              </div>
              <span className="stats__trend trend-teal">
                ↑ 34% vs año anterior
              </span>
            </div>
          </div>

          <div className="stats__card stats__card--amber">
            <div className="stats__icon-wrap stats__icon--amber">
              <img src={iconCanjes} alt="Canjes" className="stats__svg" />
            </div>
            <div className="stats__body">
              <p className="stats__value amber">
                {statsVisible ? <CountUp end={1500} suffix="+" /> : "0"}
              </p>
              <p className="stats__label">Canjes Realizados</p>
              <div className="stats__bar-bg">
                <div
                  className="stats__bar-fill fill-amber"
                  style={{ width: statsVisible ? "88%" : "0%" }}
                />
              </div>
              <span className="stats__trend trend-amber">
                ↑ 52% este semestre
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ¿CÓMO FUNCIONA? ── */}
      <section className="process">
        <div className="container">
          <p className="section__eyebrow">Proceso CircLoop</p>
          <h2 className="section__title">¿Cómo funciona CircLoop?</h2>
          <p className="section__sub">
            Desde que te registras hasta que canjeas tus premios — todo en 5
            pasos simples.
          </p>
          <div className="process__grid">
            {steps.map((s, i) => (
              <div
                className={`process-card process-card--${i + 1}`}
                key={s.num}
              >
                <div className="process-card__top">
                  <img src={s.img} alt={s.title} />
                </div>
                <div className="process-card__body">
                  <span className="process-card__step">Paso {s.num}</span>
                  <h4 className="process-card__title">{s.title}</h4>
                  <p className="process-card__desc">{s.desc}</p>
                  <button
                    className="process-card__btn"
                    onClick={() => openModal(i)}
                  >
                    Ver detalles →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="process__cta">
            <button
              className="btn btn--primary btn--lg"
              onClick={() => navigate("/registro")}
            >
              Comenzar ahora →
            </button>
          </div>
        </div>
      </section>

      {/* ── ¿POR QUÉ CIRCLOOP? ── */}
      <section className="porq">
        <div className="container">
          <p className="section__eyebrow">Razones para unirte</p>
          <h2 className="section__title">¿Por qué CircLoop?</h2>
          <p className="section__sub">
            Reciclar siempre fue lo correcto. Ahora también es lo más
            conveniente para ti.
          </p>
          <PorqCarousel />
        </div>
      </section>

      {/* ── MODAL ── */}
      {activeModal !== null && (
        <div className="modal__bg" onClick={handleModalBgClick}>
          <div className="modal__box">
            <button className="modal__close" onClick={closeModal}>
              ✕
            </button>
            <span className="modal__tag">{modalData[activeModal].tag}</span>
            <h3 className="modal__title">{modalData[activeModal].title}</h3>
            <p className="modal__desc">{modalData[activeModal].desc}</p>
            <ul className="modal__list">
              {modalData[activeModal].items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ── APRENDE + IA EDUCATIVA ── */}
      <section className="aprende-ia">
        <div className="container">
          <p className="section__eyebrow">Educación y tecnologia</p>
          <h2 className="section__title">Aprende a reciclar con IA</h2>
          <p className="section__sub">
            Conoce el porqué, el cómo y los beneficios del reciclaje — y prueba
            nuestro escáner inteligente en tiempo real.
          </p>

          <div className="aprende-ia__grid">
            {aprendeCards.map((a) => (
              <div className="aprende-ia__card" key={a.title}>
                <span className="aprende-ia__icon">{a.icon}</span>
                <h3 className="aprende-ia__card-title">{a.title}</h3>
                <p className="aprende-ia__card-desc">{a.desc}</p>
              </div>
            ))}
          </div>

          <div className="aprende-ia__btn-wrap">
            <button
              className="btn btn--primary btn--lg"
              onClick={() => navigate("/aprende")}
            >
              Aprende sobre el reciclaje →
            </button>
          </div>

          <div className="aprende-ia__cta-box">
            <div className="aprende-ia__cta-text">
              <span className="aprende-ia__cta-badge">
                🤖 IA en tiempo real
              </span>
              <h3 className="aprende-ia__cta-title">
                Prueba el escáner de materiales
              </h3>
              <p className="aprende-ia__cta-desc">
                Apunta tu cámara a cualquier objeto y nuestra inteligencia
                artificial identificará al instante si es plástico, papel,
                vidrio, metal o cartón — y te dirá dónde depositarlo.
              </p>
              <div className="aprende-ia__cta-actions">
                <button
                  className="btn btn--primary"
                  onClick={() => navigate("/scanner")}
                >
                  Probar escáner IA →
                </button>
                <button
                  className="btn btn--outline-green"
                  onClick={() => navigate("/scanner")}
                >
                  Ver guía completa
                </button>
              </div>
            </div>
            <div className="aprende-ia__cta-visual">
              <div className="aprende-ia__scan-demo">
                <span className="aprende-ia__scan-icon">📷</span>
                <div className="aprende-ia__scan-frame" />
                <span className="aprende-ia__scan-label">Escáner activo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div className="cta-banner__text">
            <h2 className="cta-banner__title">
              ¿Listo para transformar el campus?
            </h2>
            <p className="cta-banner__desc">
              Miles de estudiantes ya están sumando puntos. No te quedes fuera
              de la revolución circular de la UPC.
            </p>
            <div className="cta-banner__actions">
              <button
                className="btn btn--white"
                onClick={() => navigate("/registro")}
              >
                Unirme ahora
              </button>
              <button
                className="btn btn--ghost-white"
                onClick={() =>
                  alert("Mostrando mapa de puntos de acopio en el campus...")
                }
              >
                Ver mapa de acopio
              </button>
            </div>
          </div>
          <div className="cta-banner__image" aria-hidden="true">
            <div className="cta-banner__img-placeholder">🌿</div>
          </div>
        </div>
      </section>
    </div>
  );
}
