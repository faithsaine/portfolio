import "./projectgrid.css";

export default function ProjectGrid() {
  const projects = [
    {
      title: "Sebab Duniaku Hancur Tanpamu",
      description: "A fiction about codependency.",
      link: "https://docs.google.com/document/d/1Qd5Mhh8eioTM3Sh2JlPU7LxulXomb-bfbcGzyM-28WM/edit?usp=sharing",
      tags: ["major character death", "unhealthy relationships", "grief/mourning"],
    },
    {
      title: "Eunoia Palsu",
      description: "A short drabble about lost love.",
      link: "https://docs.google.com/document/d/1RKCaixGD_mZrnvu50XMVRe5tpKw7uSGCtC3bFoX8X2M/edit?usp=sharing",
      tags: ["light angst", "based on Anil Emre Daldal's M.", "longing"],
    },
    {
      title: "Nirmala",
      description: "Late night poetry.",
      link: "https://medium.com/@elsgy/nirmala-00f4999a11af",
      tags: ["hallucinations", "alter egos", "union"],
    },
    {
      title: "Selamat Malam, M",
      description: "Farewell letter from the perspective of a ghost.",
      link: "https://medium.com/@elsgy/selamat-malam-m-68079025a74e",
      tags: ["letters", "mentions of death", "love"],
    }
  ];

  return (
    <section className="projects">
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">

              {project.tags.map((tag, i) => (
                <span key={i} className="tag">
                   #{tag}
                  </span>
                    ))}
                    </div>
          </a>
        ))}
      </div>
    </section>
  );
}