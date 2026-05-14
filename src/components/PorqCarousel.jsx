import { useState, useEffect, useRef } from "react";
import iconMultiplesDispositivos from "../assets/icons-devices.png";
import ia from "../assets/icons-IA.png";
import vistazo from "../assets/icons-vistazo.png";
import iconSinCircloop from "../assets/icons-SinCircloop.png";
import iconConCircloop from "../assets/icons-ConCircloop.png";
const SLIDES = [
  {
    id: "acceso",
    type: "card",
    colorClass: "porq__card--green",
    icon: iconMultiplesDispositivos,
    title: "Accede donde quieras",
    desc: "Plataforma web responsive, optimizada para móvil y escritorio.",
    items: [
      "Sin descargas obligatorias",
      "Misma experiencia en todos tus dispositivos",
    ],
  },
  {
    id: "ia",
    type: "card",
    colorClass: "porq__card--teal",
    icon: ia,
    title: "IA que entiende lo que ves",
    desc: "Escanea materiales con la cámara. La IA los identifica al instante.",
    items: [
      "Reconocimiento rápido y preciso",
      "Te dice dónde depositarlo en el campus",
    ],
  },
  {
    id: "vistazo",
    type: "card",
    colorClass: "porq__card--amber",
    icon: vistazo,
    title: "Todo en un vistazo",
    desc: "Tu perfil muestra lo esencial: cuánto reciclaste y cómo vas.",
    items: [
      "Panel limpio y ordenado",
      "Sin menús escondidos ni opciones confusas",
    ],
  },
  { id: "vs", type: "vs" },
];

const TOTAL = SLIDES.length;
// Clona el último al inicio y el primero al final para el loop infinito
const EXTENDED = [SLIDES[TOTAL - 1], ...SLIDES, SLIDES[0]];
const INTERVAL_MS = 3800;

export default function PorqCarousel() {
  // idx 1..TOTAL son los slides reales; 0 y TOTAL+1 son los clones
  const [idx, setIdx] = useState(1);
  const [animated, setAnimated] = useState(true);
  const pausedRef = useRef(false);
  const touchX = useRef(0);

  // Autoplay: usa functional setState para evitar closure estancado
  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current) {
        setAnimated(true);
        setIdx((prev) => prev + 1);
      }
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  // Cuando llega al clon, salta silenciosamente al slide real equivalente
  const handleTransitionEnd = () => {
    if (idx >= TOTAL + 1) {
      setAnimated(false);
      setIdx(1);
    } else if (idx <= 0) {
      setAnimated(false);
      setIdx(TOTAL);
    }
  };

  const goTo = (n) => {
    setAnimated(true);
    setIdx(n);
  };

  const handleTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    const diff = touchX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      setAnimated(true);
      setIdx((prev) => prev + (diff > 0 ? 1 : -1));
    }
  };

  // Índice del dot activo (0-based, relativo a SLIDES)
  const dotIdx = idx <= 0 ? TOTAL - 1 : idx >= TOTAL + 1 ? 0 : idx - 1;

  return (
    <div
      className="porq__carousel-container"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div
        className="porq__carousel-track"
        style={{
          transform: `translateX(-${idx * 100}%)`,
          transition: animated
            ? "transform 0.65s cubic-bezier(0.23, 1, 0.32, 1)"
            : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {EXTENDED.map((slide, i) => (
          <div className="porq__carousel-slide" key={`${slide.id}-${i}`}>
            {slide.type === "card" ? (
              <div className={`porq__card ${slide.colorClass}`}>
                <div className="porq__icon">
                  <img src={slide.icon} alt={slide.title} />
                </div>
                <h3 className="porq__card-title">{slide.title}</h3>
                <p className="porq__card-desc">{slide.desc}</p>
                <ul className="porq__list">
                  {slide.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="porq__vs-slide">
                <div className="porq__vs">
                  <div className="porq__vs-col porq__vs-col--bad">
                    <div className="porq__icon--bad">
                      <img
                        src={iconSinCircloop}
                        alt="Sin Circloop"
                        className="porq__vs-emoji"
                      />
                    </div>

                    <h3 className="porq__vs-title">Sin CircLoop</h3>
                    <ul className="porq__vs-list">
                      <li>Proceso informal y sin registro</li>
                      <li>No sabes cuánto has contribuido</li>
                      <li>Plataformas externas complicadas</li>
                      <li>Reciclar es un acto invisible</li>
                    </ul>
                  </div>
                  <div className="porq__vs-divider" />
                  <div className="porq__vs-col porq__vs-col--good">
                    <div className="porq__icon--good">
                      <img
                        src={iconConCircloop}
                        alt="Con Circloop"
                        className="porq__vs-emoji"
                      />
                    </div>

                    <h3 className="porq__vs-title">Con CircLoop</h3>
                    <ul className="porq__vs-list">
                      <li>Ves tu impacto en tiempo real</li>
                      <li>Visualizas tu historial en un panel limpio</li>
                      <li>Interfaz diseñada para la UPC</li>
                      <li>Tu acción se vuelve parte del cambio</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="porq__carousel-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`porq__carousel-dot${dotIdx === i ? " active" : ""}`}
            onClick={() => goTo(i + 1)}
            aria-label={`Diapositiva ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
