import "./skills.css";

function Skills() {
  const skills = [
    { name: "Writing", level: 85 },
    { name: "Editing", level: 70 },
    { name: "Proofreading", level: 88 },
    { name: "Creative Writing", level: 75 },
  ];

  return (
    <section className="skills">
      <h2>My Skills</h2>

      <p className="skills-subtext">
        Here are some of the skills I've developed through my writing and academic journey!
      </p>

      <div className="skills-list">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-header">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="skill-bar">
              <div
                className="skill-fill"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;