navbar.jsx

import "./navbar.css";

function navbar({ setPage }) {
  return (
    <nav className="navbar">

      <h2>Yosevin Naisya Nidya</h2>

      <div className="nav-links">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>
        <button onClick={() => setPage("projects")}>Works</button>
        <button onClick={() => setPage("skills")}>Skills</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </div>

    </nav>
  );
}

export default navbar;

