import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Aprende.css";
import heroBg from "../assets/simboloReciclaje1.jpg";

// ── Datos curiosos ─────────────────────────────────────
const datos = [
  {
    icon: "🌍",
    value: "2.000M",
    label: "toneladas de residuos se generan al año en el mundo",
  },
  {
    icon: "⚡",
    value: "95%",
    label: "menos energía usa el aluminio reciclado vs. el virgen",
  },
  {
    icon: "🌳",
    value: "17",
    label: "árboles se salvan por cada tonelada de papel reciclado",
  },
  {
    icon: "⏳",
    value: "500",
    label: "años tarda una botella PET en degradarse en la naturaleza",
  },
];

// ── Tips ───────────────────────────────────────────────
const tips = [
  {
    icon: "🚿",
    tip: "Lava los envases antes de depositar — los residuos orgánicos contaminan los reciclables.",
  },
  {
    icon: "📦",
    tip: "Dobla las cajas de cartón para ahorrar espacio en los contenedores.",
  },
  {
    icon: "🔢",
    tip: "Revisa el número del plástico — solo los tipos 1 (PET) y 2 (HDPE) se aceptan en puntos convencionales.",
  },
  {
    icon: "🪟",
    tip: "El vidrio templado (espejos, parabrisas) NO va con el vidrio convencional.",
  },
  {
    icon: "🧴",
    tip: "Retira las tapas metálicas de los frascos de vidrio antes de reciclarlos.",
  },
  {
    icon: "📰",
    tip: "El papel con grasa (como cajas de pizza sucias) no es reciclable — va a la basura general.",
  },
  {
    icon: "🥤",
    tip: "Aplasta las botellas de plástico y latas para reducir volumen y facilitar el transporte.",
  },
  {
    icon: "♻️",
    tip: "Separa en origen: no esperes al último momento para clasificar tus residuos.",
  },
];

// ── Secciones de aprendizaje ───────────────────────────
const secciones = [
  {
    icon: "🌱",
    tag: "¿Por qué reciclar?",
    tagClass: "tag-green",
    title: "El problema que el reciclaje resuelve",
    paras: [
      "El mundo genera más de 2.000 millones de toneladas de residuos sólidos al año. Sin acción urgente, esta cifra crecerá un 70% para 2050. La mayor parte de estos residuos termina en rellenos sanitarios, océanos o incineradoras, generando emisiones de CO₂ y destruyendo ecosistemas.",
      "Reciclar permite conservar recursos naturales no renovables, reducir el consumo de energía en procesos industriales y disminuir las emisiones de gases de efecto invernadero. Es una de las acciones más impactantes que puedes tomar desde tu campus universitario.",
    ],
    items: [
      "Una botella PET tarda entre 450 y 1000 años en degradarse",
      "Reciclar 1 tonelada de papel salva 17 árboles y 26.000 litros de agua",
      "El aluminio se puede reciclar indefinidamente sin perder propiedades",
      "Producir vidrio reciclado emite un 20% menos de CO₂ que el vidrio virgen",
      "La economía circular transforma residuos en nuevos recursos productivos",
    ],
  },
  {
    icon: "📖",
    tag: "¿Cómo hacerlo bien?",
    tagClass: "tag-blue",
    title: "Separación correcta en 5 pasos",
    paras: [
      "Reciclar correctamente es tan importante como reciclar. La contaminación cruzada — mezclar reciclables con orgánicos o no reciclables — puede inutilizar lotes enteros de material. Una sola lata con restos de comida puede arruinar 100 kg de papel reciclable.",
      "La clave está en la separación en origen: clasificar los residuos en el momento en que los generas, antes de que se mezclen. Identifica los tipos de plástico, limpia los envases y ubica los puntos de acopio más cercanos en tu campus.",
    ],
    items: [
      "Paso 1: Identifica el material — plástico, papel, vidrio, metal u orgánico",
      "Paso 2: Lava los envases para eliminar residuos de comida",
      "Paso 3: Retira tapas, etiquetas y elementos de otros materiales",
      "Paso 4: Compacta el material para ahorrar espacio",
      "Paso 5: Deposita en el contenedor correcto del punto de acopio",
    ],
  },
  {
    icon: "⭐",
    tag: "Beneficios para ti",
    tagClass: "tag-amber",
    title: "Lo que ganas reciclando en CircLoop",
    paras: [
      "En CircLoop el reciclaje no solo cuida el planeta — te recompensa directamente. Cada kilogramo que depositas se convierte en puntos en tu billetera virtual, canjeables por productos y descuentos exclusivos de la UPC.",
      "Los estudiantes más activos aparecen en el ranking semanal, obtienen bonos especiales y pueden donar sus puntos a causas ambientales en nombre de la universidad. Más de 500 estudiantes ya están acumulando puntos este ciclo.",
    ],
    items: [
      "Plástico: 10 pts/kg — Papel: 8 pts/kg",
      "Vidrio: 12 pts/kg — Metal: 15 pts/kg",
      "50 puntos de bienvenida al registrarte",
      "Bono del 20% si reciclas más de 5 kg al mes",
      "Canjea por: descuentos en cafetería, polos, mochilas y más",
    ],
  },
];

// ── Preguntas quiz ICFES ───────────────────────────────
const questions = [
  {
    cat: "¿Por qué reciclar?",
    tagClass: "tag-green",
    ctx: "Según datos del Banco Mundial, el mundo genera más de 2.000 millones de toneladas de residuos sólidos al año. Se proyecta que esta cifra aumentará un 70% para el año 2050 si no se toman medidas urgentes.",
    q: "De acuerdo con el texto anterior, ¿cuál es la principal razón por la que el reciclaje se convierte en una necesidad urgente a nivel global?",
    opts: [
      "Porque permite generar empleos en el sector industrial",
      "Porque reduce el volumen de residuos que sobrecargaría los sistemas de gestión",
      "Porque es una actividad rentable para las municipalidades",
      "Porque disminuye el uso de transporte público",
    ],
    ans: 1,
    exp: "El texto señala que la generación de residuos crecerá un 70%, lo que hace urgente reducir el volumen a través del reciclaje.",
  },
  {
    cat: "¿Por qué reciclar?",
    tagClass: "tag-green",
    ctx: "El plástico es uno de los materiales más contaminantes del planeta. Una botella PET puede tardar entre 450 y 1000 años en degradarse. Sin embargo, si se recicla, puede convertirse en fibra textil, mobiliario urbano o nuevos envases.",
    q: "¿Qué conclusión se puede extraer del texto sobre el ciclo de vida del plástico reciclado?",
    opts: [
      "El plástico reciclado tiene menor calidad que el virgen",
      "El reciclaje permite reinsertar el plástico al ciclo productivo, evitando su acumulación",
      "El único destino útil del plástico es la incineración",
      "El plástico no puede transformarse en productos de uso cotidiano",
    ],
    ans: 1,
    exp: "El texto indica que el plástico reciclado puede convertirse en fibra textil, mobiliario y nuevos envases, lo que evidencia su reinserción productiva.",
  },
  {
    cat: "¿Por qué reciclar?",
    tagClass: "tag-green",
    ctx: "La producción de aluminio a partir de material reciclado consume un 95% menos de energía que la producción a partir de bauxita (mineral virgen). Además, el aluminio puede reciclarse indefinidamente sin perder sus propiedades.",
    q: "Si una planta productora decide usar únicamente aluminio reciclado, ¿cuál sería el beneficio más significativo según el texto?",
    opts: [
      "Reducción del 95% en el consumo energético del proceso",
      "Eliminación total de los residuos industriales",
      "Aumento del precio del aluminio en el mercado",
      "Mayor resistencia del aluminio producido",
    ],
    ans: 0,
    exp: "El texto establece explícitamente que producir aluminio reciclado consume un 95% menos de energía que el proceso convencional.",
  },
  {
    cat: "¿Cómo hacerlo bien?",
    tagClass: "tag-blue",
    ctx: "Los sistemas de separación en origen clasifican los residuos en: orgánicos (restos de comida, plantas), inorgánicos reciclables (plástico, papel, vidrio, metal) e inorgánicos no reciclables (papel higiénico usado, pañales, colillas). La contaminación cruzada ocurre cuando materiales reciclables son mezclados con residuos orgánicos o no reciclables.",
    q: "Una estudiante deposita en el contenedor de papel: hojas impresas, una caja de pizza con restos de queso y periódicos limpios. Según el texto, ¿qué problema genera esta acción?",
    opts: [
      "Ninguno, todos son materiales de papel",
      "Contaminación cruzada por los restos orgánicos de la caja de pizza",
      "Exceso de volumen en el contenedor",
      "Incorrecta clasificación del periódico",
    ],
    ans: 1,
    exp: "La caja de pizza con restos de queso contamina los demás materiales reciclables con residuos orgánicos, generando contaminación cruzada.",
  },
  {
    cat: "¿Cómo hacerlo bien?",
    tagClass: "tag-blue",
    ctx: "El triángulo de Möbius con un número del 1 al 7 en su interior identifica el tipo de plástico. Los tipos 1 (PET) y 2 (HDPE) son los más aceptados en los sistemas de reciclaje convencionales. Los tipos 3 al 7 requieren procesos especializados y muchos centros de acopio no los aceptan.",
    q: "Un estudiante tiene una botella de agua (tipo 1), un envase de detergente (tipo 2) y una bolsa plástica (tipo 4). ¿Cuál es la acción más adecuada según el texto?",
    opts: [
      "Reciclar los tres en el mismo contenedor",
      "Reciclar solo la botella y el envase de detergente en el punto convencional",
      "Desechar todos en la basura general",
      "Reciclar solo la bolsa plástica por ser más flexible",
    ],
    ans: 1,
    exp: "Solo los tipos 1 y 2 son ampliamente aceptados en sistemas convencionales. La bolsa tipo 4 requiere proceso especializado.",
  },
  {
    cat: "¿Cómo hacerlo bien?",
    tagClass: "tag-blue",
    ctx: "Para que el vidrio sea reciclable debe estar libre de: tapas metálicas, tierra, piedras, cristales de ventana o espejos. Las botellas de medicamentos de color ámbar y los frascos de alimentos son aceptados. El vidrio templado (de hornos o parabrisas) no es reciclable junto con el vidrio convencional.",
    q: "¿Cuál de los siguientes materiales NO debería depositarse en el contenedor de vidrio según el texto?",
    opts: [
      "Frasco de mermelada sin tapa",
      "Botella de vino limpia",
      "Botella de medicamentos color ámbar",
      "Vidrio del parabrisas de un auto",
    ],
    ans: 3,
    exp: "El vidrio templado como el de parabrisas no es reciclable junto con el vidrio convencional por sus propiedades físicas diferentes.",
  },
  {
    cat: "Beneficios para ti",
    tagClass: "tag-amber",
    ctx: "CircLoop es una plataforma universitaria que convierte el reciclaje en puntos canjeables. Cada material tiene un valor diferente: plástico 10 pts/kg, papel 8 pts/kg, vidrio 12 pts/kg y metal 15 pts/kg. Los usuarios que reciclan más de 5 kg al mes reciben un bono del 20% adicional sobre sus puntos.",
    q: "Una estudiante recicló 2 kg de metal y 3 kg de vidrio en un mes. ¿Cuántos puntos acumuló en total?",
    opts: ["60 puntos", "66 puntos", "58 puntos", "72 puntos"],
    ans: 1,
    exp: "2 kg metal × 15 = 30 pts. 3 kg vidrio × 12 = 36 pts. Total = 66 pts. No aplica bono porque no supera 5 kg.",
  },
  {
    cat: "Beneficios para ti",
    tagClass: "tag-amber",
    ctx: "Según el reglamento de CircLoop, los puntos tienen vigencia de 12 meses desde su acumulación. Los canjes disponibles incluyen: descuento del 15% en cafetería (200 pts), polo universitario (500 pts), mochila CircLoop (800 pts) y donación ambiental a nombre del estudiante (150 pts).",
    q: "Un estudiante tiene 750 puntos acumulados hace 8 meses. ¿Cuál es la combinación de canjes que puede realizar sin quedarse sin puntos?",
    opts: [
      "Mochila CircLoop (800 pts)",
      "Polo universitario + donación ambiental (650 pts)",
      "Dos descuentos en cafetería + polo universitario (900 pts)",
      "Polo universitario + dos descuentos en cafetería (900 pts)",
    ],
    ans: 1,
    exp: "Con 750 puntos puede canjear el polo (500) + donación (150) = 650 pts. Las opciones A, C y D superan sus puntos disponibles.",
  },
  {
    cat: "Beneficios para ti",
    tagClass: "tag-amber",
    ctx: "Un estudio en 5 universidades latinoamericanas mostró que los estudiantes que participan en programas de reciclaje con incentivos reportan: 40% más conciencia ambiental, 30% más participación en actividades sostenibles y 25% más satisfacción con su entorno universitario.",
    q: "Según el estudio, ¿cuál es el beneficio de mayor magnitud que genera la participación en programas de reciclaje con incentivos?",
    opts: [
      "Mayor satisfacción con el entorno universitario (25%)",
      "Mayor participación en actividades sostenibles (30%)",
      "Mayor conciencia ambiental (40%)",
      "Mayor rendimiento académico",
    ],
    ans: 2,
    exp: "El texto indica que la conciencia ambiental aumenta un 40%, siendo el porcentaje más alto de los tres beneficios mencionados.",
  },
  {
    cat: "¿Por qué reciclar?",
    tagClass: "tag-green",
    ctx: "La economía circular propone que los materiales nunca se conviertan en residuos, sino que circulen continuamente en el sistema productivo. A diferencia del modelo lineal (extraer → producir → usar → desechar), la economía circular busca que cada producto, al terminar su vida útil, se convierta en recurso para otro proceso.",
    q: "¿En qué se diferencia fundamentalmente la economía circular del modelo lineal según el texto?",
    opts: [
      "En que la economía circular produce más bienes de consumo",
      "En que los materiales se reinsertan al ciclo productivo en lugar de desecharse",
      "En que elimina completamente la necesidad de materias primas",
      "En que reduce la producción industrial a la mitad",
    ],
    ans: 1,
    exp: "El texto señala que la economía circular busca que los productos al terminar su vida útil se conviertan en recursos, a diferencia del modelo lineal que termina en desecho.",
  },
];

// ── CountUp ───────────────────────────────────────────
function CountUp({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const startTime = performance.now();
        const duration = 1800;
        function update(now) {
          const p = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(ease * (typeof end === "number" ? end : 0)));
          if (p < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);
  if (typeof end !== "number")
    return (
      <span ref={ref}>
        {end}
        {suffix}
      </span>
    );
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Aprende() {
  const navigate = useNavigate();

  // ── Animación secciones ───────────────────────────────
  useEffect(() => {
    const els = document.querySelectorAll(".ap-animate");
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
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // ── Quiz state ────────────────────────────────────────
  const [quizPhase, setQuizPhase] = useState("idle"); // idle | quiz | result
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [catScores, setCatScores] = useState({});

  function startQuiz() {
    setQuizPhase("quiz");
    setQIdx(0);
    setScore(0);
    setAnswered(false);
    setSelected(null);
    setCatScores({});
  }

  function handleAnswer(i) {
    if (answered) return;
    setAnswered(true);
    setSelected(i);
    const q = questions[qIdx];
    const newCat = { ...catScores };
    if (!newCat[q.cat]) newCat[q.cat] = { ok: 0, tot: 0 };
    newCat[q.cat].tot++;
    if (i === q.ans) {
      setScore((s) => s + 1);
      newCat[q.cat].ok++;
    }
    setCatScores(newCat);
  }

  function handleNext() {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setAnswered(false);
      setSelected(null);
    } else {
      setQuizPhase("result");
    }
  }

  const letters = ["A", "B", "C", "D"];
  const q = questions[qIdx];
  const pct =
    quizPhase === "result" ? 100 : Math.round((qIdx / questions.length) * 100);
  const scorePct = Math.round((score / questions.length) * 100);
  let resultEmoji = "😅",
    resultMsg = "Sigue estudiando, ¡la práctica hace al maestro!";
  if (scorePct >= 80) {
    resultEmoji = "🌟";
    resultMsg = "¡Excelente! Dominas los temas de reciclaje.";
  } else if (scorePct >= 60) {
    resultEmoji = "👍";
    resultMsg = "¡Bien hecho! Ya tienes buenas bases ecológicas.";
  } else if (scorePct >= 40) {
    resultEmoji = "📚";
    resultMsg = "Repasa el contenido y vuelve a intentarlo.";
  }

  return (
    <div className="ap">
      {/* ── HERO ── */}
      <section
        className="ap__hero"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="ap__hero-overlay" />
        <div className="ap__hero-content">
          <span className="ap__badge">Educación Ambiental</span>
          <h1 className="ap__hero-title">
            Aprende a reciclar
            <br />y cuida tu planeta
          </h1>
          <p className="ap__hero-desc">
            Descubre por qué reciclar importa, cómo hacerlo correctamente y qué
            beneficios obtienes en CircLoop. Luego pon a prueba tu conocimiento
            con nuestro quiz tipo ICFES.
          </p>
          <div className="ap__hero-actions">
            <button
              className="ap__btn-primary"
              onClick={() => navigate("/aprende")}
            >
              Ir al quiz →
            </button>
            <button
              className="ap__btn-ghost"
              onClick={() => navigate("/scanner")}
            >
              Probar escáner IA
            </button>
          </div>
        </div>
      </section>

      {/* ── DATOS CURIOSOS ── */}
      <section className="ap__datos">
        <div className="ap__container">
          <p className="ap__eyebrow">Sabías que...</p>
          <h2 className="ap__section-title">El reciclaje en números</h2>
          <div className="ap__datos-grid">
            {datos.map((d, i) => (
              <div className="ap__dato-card ap-animate" key={i}>
                <span className="ap__dato-icon">{d.icon}</span>
                <div className="ap__dato-value">{d.value}</div>
                <p className="ap__dato-label">{d.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECCIONES APRENDIZAJE ── */}
      <section className="ap__learn">
        <div className="ap__container">
          <p className="ap__eyebrow">Contenido educativo</p>
          <h2 className="ap__section-title">Todo lo que necesitas saber</h2>
          <p className="ap__section-sub">
            Antes de hacer el quiz, familiarízate con estos tres temas clave.
          </p>
          {secciones.map((s, i) => (
            <div
              className={`ap__learn-card ap-animate ${i % 2 === 1 ? "ap__learn-card--reverse" : ""}`}
              key={i}
            >
              <div className="ap__learn-text">
                <span className={`ap__tag ${s.tagClass}`}>{s.tag}</span>
                <h3 className="ap__learn-title">{s.title}</h3>
                {s.paras.map((p, j) => (
                  <p className="ap__learn-para" key={j}>
                    {p}
                  </p>
                ))}
                <ul className="ap__learn-list">
                  {s.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ap__learn-visual">
                <span className="ap__learn-big-icon">{s.icon}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIPS ── */}
      <section className="ap__tips">
        <div className="ap__container">
          <p className="ap__eyebrow">Buenas prácticas</p>
          <h2 className="ap__section-title">Tips para reciclar mejor</h2>
          <div className="ap__tips-grid">
            {tips.map((t, i) => (
              <div className="ap__tip-card ap-animate" key={i}>
                <span className="ap__tip-icon">{t.icon}</span>
                <p className="ap__tip-text">{t.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUIZ ── */}
      <section className="ap__quiz" id="quiz-section">
        <div className="ap__container">
          <p className="ap__eyebrow">Pon a prueba tu conocimiento</p>
          <h2 className="ap__section-title">Quiz tipo ICFES</h2>
          <p className="ap__section-sub">
            10 preguntas con texto de apoyo. Lee con atención y elige la mejor
            respuesta.
          </p>

          <div className="ap__quiz-box">
            {/* ── IDLE ── */}
            {quizPhase === "idle" && (
              <div className="ap__quiz-start">
                <span className="ap__quiz-start-icon">📝</span>
                <h3 className="ap__quiz-start-title">¿Listo para el quiz?</h3>
                <p className="ap__quiz-start-desc">
                  10 preguntas sobre reciclaje, separadas en 3 categorías. Cada
                  pregunta incluye un texto de apoyo — léelo con cuidado antes
                  de responder.
                </p>
                <div className="ap__quiz-start-tags">
                  <span className="ap__tag tag-green">¿Por qué reciclar?</span>
                  <span className="ap__tag tag-blue">¿Cómo hacerlo bien?</span>
                  <span className="ap__tag tag-amber">Beneficios CircLoop</span>
                </div>
                <button className="ap__btn-quiz" onClick={startQuiz}>
                  Comenzar quiz →
                </button>
              </div>
            )}

            {/* ── QUIZ ── */}
            {quizPhase === "quiz" && (
              <div className="ap__quiz-play">
                <div className="ap__quiz-prog-bar">
                  <div
                    className="ap__quiz-prog-fill"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="ap__quiz-prog-info">
                  <span>
                    Pregunta {qIdx + 1} de {questions.length}
                  </span>
                  <span style={{ color: "#4caf50", fontWeight: 700 }}>
                    {score} correctas
                  </span>
                </div>
                <span className={`ap__tag ${q.tagClass}`}>{q.cat}</span>
                <div className="ap__quiz-context">{q.ctx}</div>
                <div className="ap__quiz-q">{q.q}</div>
                <div className="ap__quiz-opts">
                  {q.opts.map((opt, i) => {
                    let cls = "ap__quiz-opt";
                    if (answered) {
                      if (i === q.ans) cls += " correct";
                      else if (i === selected) cls += " wrong";
                    }
                    return (
                      <button
                        key={i}
                        className={cls}
                        onClick={() => handleAnswer(i)}
                        disabled={answered}
                      >
                        <span className="ap__opt-letter">{letters[i]}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`ap__quiz-fb ${selected === q.ans ? "fb-ok" : "fb-err"}`}
                  >
                    {selected === q.ans
                      ? "✓ Correcto. "
                      : `✗ Incorrecto. La respuesta es la opción ${letters[q.ans]}. `}
                    {q.exp}
                  </div>
                )}
                {answered && (
                  <button className="ap__btn-quiz" onClick={handleNext}>
                    {qIdx + 1 < questions.length
                      ? "Siguiente pregunta →"
                      : "Ver resultados →"}
                  </button>
                )}
              </div>
            )}

            {/* ── RESULT ── */}
            {quizPhase === "result" && (
              <div className="ap__quiz-result">
                <div className="ap__result-emoji">{resultEmoji}</div>
                <div className="ap__result-score">
                  {score}/{questions.length}
                </div>
                <p className="ap__result-msg">{resultMsg}</p>
                <div className="ap__result-cards">
                  <div className="ap__result-card">
                    <span
                      className="ap__result-num"
                      style={{ color: "#4caf50" }}
                    >
                      {score}
                    </span>
                    <span className="ap__result-lbl">Correctas</span>
                  </div>
                  <div className="ap__result-card">
                    <span
                      className="ap__result-num"
                      style={{ color: "#e24b4a" }}
                    >
                      {questions.length - score}
                    </span>
                    <span className="ap__result-lbl">Incorrectas</span>
                  </div>
                  <div className="ap__result-card">
                    <span
                      className="ap__result-num"
                      style={{ color: "#378add" }}
                    >
                      {scorePct}%
                    </span>
                    <span className="ap__result-lbl">Puntaje</span>
                  </div>
                </div>
                <div className="ap__result-bars">
                  {Object.entries(catScores).map(([cat, v]) => {
                    const p = Math.round((v.ok / v.tot) * 100);
                    const col =
                      p >= 70 ? "#4caf50" : p >= 40 ? "#ef9f27" : "#e24b4a";
                    return (
                      <div className="ap__rbar-row" key={cat}>
                        <span className="ap__rbar-lbl">{cat}</span>
                        <div className="ap__rbar-bg">
                          <div
                            className="ap__rbar-fill"
                            style={{ width: `${p}%`, background: col }}
                          />
                        </div>
                        <span className="ap__rbar-val" style={{ color: col }}>
                          {v.ok}/{v.tot}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="ap__result-actions">
                  <button className="ap__btn-quiz" onClick={startQuiz}>
                    Reintentar ↺
                  </button>
                  <button
                    className="ap__btn-secondary"
                    onClick={() => navigate("/scanner")}
                  >
                    Probar escáner IA →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="ap__cta">
        <div className="ap__container ap__cta-inner">
          <div>
            <h2 className="ap__cta-title">¿Listo para empezar a reciclar?</h2>
            <p className="ap__cta-desc">
              Prueba el escáner de IA y empieza a acumular puntos hoy mismo.
            </p>
          </div>
          <div className="ap__cta-btns">
            <button
              className="ap__btn-primary"
              onClick={() => navigate("/scanner")}
            >
              Ir al escáner IA →
            </button>
            <button
              className="ap__btn-ghost-dark"
              onClick={() => navigate("/")}
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
