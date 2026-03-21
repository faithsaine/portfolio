import "./App.css";
import { useState } from "react";

import Navbar from "./sections/navbar";
import Hero from "./sections/hero";
import About from "./sections/about";
import Projects from "./sections/projects";
import Skills from "./sections/skills";
import Contact from "./sections/contact";

function App() {
  const [page, setPage] = useState("home");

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

  return (
    <div className="app">
      <div className="app-container">
        
        
        <Navbar setPage={setPage} currentPage={page} />

        
        <div key={page} className="app-content">
          {renderPage()}
        </div>

      </div>
    </div>
  );
}

export default App;