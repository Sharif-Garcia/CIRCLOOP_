import { useEffect, useRef, useState } from "react";
import "../css/Educacion.css";

const MODEL_URL = "https://teachablemachine.withgoogle.com/models/MqyNoknGM/";

const guias = [
  {
    icon: "🧴",
    tipo: "Plástico",
    color: "#fff3e0",
    border: "#ef9f27",
    txt: "#854f0b",
    tips: [
      "Botellas de agua y refrescos",
      "Envases de shampoo y limpieza",
      "Bolsas y empaques plásticos",
      "Lava y aplasta antes de depositar",
    ],
  },
  {
    icon: "📦",
    tipo: "Cartón",
    color: "#faeeda",
    border: "#ba7517",
    txt: "#633806",
    tips: [
      "Cajas de cereales y zapatos",
      "Tubos de papel higiénico",
      "Cajas de envío y embalaje",
      "Dóblalo para ahorrar espacio",
    ],
  },
  {
    icon: "🥫",
    tipo: "Metal",
    color: "#e8f5e9",
    border: "#4caf50",
    txt: "#2e7d32",
    tips: [
      "Latas de atún, frijoles, refrescos",
      "Tapas metálicas de frascos",
      "Papel aluminio limpio",
      "Aplasta las latas antes de depositar",
    ],
  },
  {
    icon: "📰",
    tipo: "Papel",
    color: "#e3f2fd",
    border: "#378add",
    txt: "#0c447c",
    tips: [
      "Periódicos y revistas",
      "Hojas de cuaderno y fotocopias",
      "Sobres y papel de regalo",
      "Que esté seco y sin grasa",
    ],
  },
  {
    icon: "🍶",
    tipo: "Vidrio",
    color: "#e1f5ee",
    border: "#1d9e75",
    txt: "#085041",
    tips: [
      "Botellas de vidrio de bebidas",
      "Frascos de mermelada y salsas",
      "Envases de perfumes",
      "Sin tapa metálica al depositar",
    ],
  },
  {
    icon: "🗑️",
    tipo: "Basura",
    color: "#fce8e8",
    border: "#e24b4a",
    txt: "#791f1f",
    tips: [
      "Restos de comida contaminados",
      "Papel higiénico usado",
      "Materiales mixtos no separables",
      "Va al contenedor general",
    ],
  },
];

const labelMap = {
  plastico: "Plástico",
  plástico: "Plástico",
  carton: "Cartón",
  cartón: "Cartón",
  metal: "Metal",
  papel: "Papel",
  basura: "Basura",
  vidrio: "Vidrio",
};

const colorMap = {
  Plástico: { bg: "#fff3e0", border: "#ef9f27", txt: "#854f0b" },
  Cartón: { bg: "#faeeda", border: "#ba7517", txt: "#633806" },
  Metal: { bg: "#e8f5e9", border: "#4caf50", txt: "#2e7d32" },
  Papel: { bg: "#e3f2fd", border: "#378add", txt: "#0c447c" },
  Vidrio: { bg: "#e1f5ee", border: "#1d9e75", txt: "#085041" },
  Basura: { bg: "#fce8e8", border: "#e24b4a", txt: "#791f1f" },
};

export default function Educacion() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const modelRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);

  const [modelLoaded, setModelLoaded] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [tab, setTab] = useState("scanner");

  // ── Detener cámara ─────────────────────────────────────
  function stopCamera() {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  }

  // ── Cargar modelo ──────────────────────────────────────
  useEffect(() => {
    async function loadModel() {
      setLoadingMsg("Cargando modelo de IA...");
      try {
        await new Promise((resolve, reject) => {
          if (window.tmImage) return resolve();
          const script = document.createElement("script");
          script.src =
            "https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8/dist/teachablemachine-image.min.js";
          script.onload = resolve;
          script.onerror = () =>
            reject(new Error("No se pudo cargar la librería"));
          document.head.appendChild(script);
        });
        const modelURL = MODEL_URL + "model.json";
        const metadataURL = MODEL_URL + "metadata.json";
        modelRef.current = await window.tmImage.load(modelURL, metadataURL);
        setModelLoaded(true);
        setLoadingMsg("");
      } catch (err) {
        console.error("Error cargando modelo:", err);
        setLoadingMsg("Error al cargar el modelo. Intenta recargar.");
      }
    }
    loadModel();
    return () => stopCamera();
  }, []);

  // ── Iniciar cámara ─────────────────────────────────────
  async function startCamera() {
    if (!modelLoaded) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: 400, height: 400 },
      });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setScanning(true);
      setResult(null);
      predict();
    } catch (err) {
      console.error("Error de cámara:", err);
      alert("No se pudo acceder a la cámara. Verifica los permisos.");
    }
  }

  // ── Loop de predicción ─────────────────────────────────
  async function predict() {
    if (!modelRef.current || !videoRef.current) return;
    try {
      const predictions = await modelRef.current.predict(videoRef.current);
      const top = predictions.reduce((a, b) =>
        a.probability > b.probability ? a : b,
      );
      const label = labelMap[top.className.toLowerCase()] || top.className;
      setResult(label);
      setConfidence(Math.round(top.probability * 100));
    } catch (err) {
      console.error("Error en predicción:", err);
    }
    rafRef.current = requestAnimationFrame(predict);
  }

  const c = result ? colorMap[result] : null;

  return (
    <div className="edu">
      {/* ── HERO ── */}
      <section className="edu__hero">
        <div className="edu__hero-overlay" />
        <div className="edu__hero-content">
          <span className="edu__badge">IA Educativa</span>
          <h1 className="edu__title">
            Aprende a reciclar
            <br />
            con inteligencia artificial
          </h1>
          <p className="edu__desc">
            Escanea materiales en tiempo real, aprende qué reciclar y
            conviértete en un agente de cambio en tu campus.
          </p>
          <div className="edu__tabs">
            <button
              className={`edu__tab ${tab === "scanner" ? "active" : ""}`}
              onClick={() => setTab("scanner")}
            >
              🔍 Escáner IA
            </button>
            <button
              className={`edu__tab ${tab === "guias" ? "active" : ""}`}
              onClick={() => setTab("guias")}
            >
              📚 Guías de reciclaje
            </button>
          </div>
        </div>
      </section>

      {/* ── ESCÁNER ── */}
      {tab === "scanner" && (
        <section className="edu__scanner-section">
          <div className="edu__container">
            <div className="edu__scanner-wrap">
              {/* Cámara */}
              <div className="edu__camera-box">
                <video
                  ref={videoRef}
                  className={`edu__video ${scanning ? "active" : ""}`}
                  playsInline
                  muted
                />
                <canvas ref={canvasRef} style={{ display: "none" }} />
                {!scanning && (
                  <div className="edu__camera-placeholder">
                    <span className="edu__camera-icon">📷</span>
                    <p>La cámara aparecerá aquí</p>
                  </div>
                )}
                {scanning && (
                  <div className="edu__scan-overlay">
                    <div className="edu__scan-frame" />
                  </div>
                )}
              </div>

              {/* Controles y resultado */}
              <div className="edu__scanner-controls">
                <h2 className="edu__scanner-title">Escáner de materiales</h2>
                <p className="edu__scanner-desc">
                  Apunta la cámara hacia un material reciclable y la IA lo
                  identificará automáticamente en tiempo real.
                </p>

                {loadingMsg && (
                  <div className="edu__loading">
                    <span className="edu__spinner" />
                    {loadingMsg}
                  </div>
                )}

                {!scanning ? (
                  <button
                    className="edu__btn-scan"
                    onClick={startCamera}
                    disabled={!modelLoaded}
                  >
                    {modelLoaded ? "▶ Iniciar escáner" : "Cargando IA..."}
                  </button>
                ) : (
                  <button className="edu__btn-stop" onClick={stopCamera}>
                    ⏹ Detener cámara
                  </button>
                )}

                {result && c && (
                  <div
                    className="edu__result"
                    style={{ background: c.bg, borderColor: c.border }}
                  >
                    <div className="edu__result-label" style={{ color: c.txt }}>
                      Material detectado
                    </div>
                    <div className="edu__result-name" style={{ color: c.txt }}>
                      {result}
                    </div>
                    <div className="edu__result-bar-bg">
                      <div
                        className="edu__result-bar-fill"
                        style={{
                          width: `${confidence}%`,
                          background: c.border,
                        }}
                      />
                    </div>
                    <div className="edu__result-conf" style={{ color: c.txt }}>
                      Confianza: {confidence}%
                    </div>
                    {result === "Basura" ? (
                      <p className="edu__result-tip" style={{ color: c.txt }}>
                        ⚠️ Este material va al contenedor de basura general.
                      </p>
                    ) : (
                      <p className="edu__result-tip" style={{ color: c.txt }}>
                        ✓ Deposítalo en el contenedor de{" "}
                        <strong>{result}</strong> del campus.
                      </p>
                    )}
                  </div>
                )}

                <div className="edu__scanner-tips">
                  <p>
                    💡 <strong>Consejos para mejor detección:</strong>
                  </p>
                  <ul>
                    <li>Buena iluminación sobre el objeto</li>
                    <li>Mantén el objeto centrado en la cámara</li>
                    <li>Acerca el objeto para mejor resultado</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── GUÍAS ── */}
      {tab === "guias" && (
        <section className="edu__guias-section">
          <div className="edu__container">
            <h2 className="edu__guias-title">Guía completa de reciclaje</h2>
            <p className="edu__guias-sub">
              Aprende qué materiales van en cada contenedor y cómo prepararlos
              correctamente.
            </p>
            <div className="edu__guias-grid">
              {guias.map((g) => (
                <div
                  key={g.tipo}
                  className="edu__guia-card"
                  style={{ background: g.color, borderColor: g.border }}
                >
                  <div className="edu__guia-icon">{g.icon}</div>
                  <h3 className="edu__guia-tipo" style={{ color: g.txt }}>
                    {g.tipo}
                  </h3>
                  <ul className="edu__guia-tips">
                    {g.tips.map((t, i) => (
                      <li key={i} style={{ color: g.txt }}>
                        <span style={{ color: g.border }}>✓</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
