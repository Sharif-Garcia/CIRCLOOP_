import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Educacion from "./pages/Educacion";
import Aprende from "./pages/Aprende";
import Plataforma from "./pages/Plataforma";
import QuienesSomos from "./pages/QuienesSomos";
import NoMatch from "./pages/NoMatch";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.scrollTo(0, 0);
    document.body.scrollTo(0, 0);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <ScrollToTop />

      <PublicLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scanner" element={<Educacion />} />
          <Route path="/aprende" element={<Aprende />} />
          <Route path="/plataforma" element={<Plataforma />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="*" element={<NoMatch />} />
        </Routes>
      </PublicLayout>
    </div>
  );
}

export default App;
