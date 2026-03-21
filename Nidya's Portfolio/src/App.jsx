import "./App.css";
import { useState, useEffect } from "react";

import Navbar from "./sections/navbar";
import Hero from "./sections/hero";
import About from "./sections/about";
import Projects from "./sections/projects";
import Skills from "./sections/skills";
import Contact from "./sections/contact";
import Footer from "./sections/footer";

import Loader from "./components/Loader";

function App() {
  const [page, setPage] = useState("home");
  const [loading, setLoading] = useState(true);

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

  
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      <div className="app-container">

        {loading && <Loader />}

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