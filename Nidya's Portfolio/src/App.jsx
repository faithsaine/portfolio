import "./App.css";
import { useState, useEffect } from "react";

import Navbar from "./sections/navbar";
import Hero from "./sections/hero";
import About from "./sections/about";
import Projects from "./sections/projects";
import Skills from "./sections/skills";
import Contact from "./sections/contact";
import Footer from "./sections/footer";

import Loader from "./sections/loader"; 

function App() {
  const [page, setPage] = useState("home");

  // loader states
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);

  function renderPage() {
    switch (page) {
      case "home":
        return <Hero />;
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "skills":
        return <Skills />;
      case "contact":
        return <Contact />;
      default:
        return <div>Page not found</div>;
    }
  }

  // ✅ wait for full page load
  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => setLoading(false), 300); // small smooth delay
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  return (
    <div className="app">
      <div className="app-container">

        {/* ✅ Loader (sits on top of everything) */}
        {showLoader && (
          <Loader
            triggerFade={!loading}
            onFinish={() => setShowLoader(false)}
          />
        )}

        <Navbar setPage={setPage} currentPage={page} />

        <div key={page} className="app-content">
          {renderPage()}
        </div>

        <Footer />

      </div>
    </div>
  );
}

export default App;