import ProjectGrid from "../features/projectgrid";
import "./projects.css";

function Projects() {
  return (
    <section className="projects">
      <h2>My Works</h2>

      <div className="projects-container">
        <ProjectGrid />
      </div>
    </section>
  );
}

export default Projects;