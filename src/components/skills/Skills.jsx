
import React from "react";

const SkillsSection = ({ title, skills }) => {
  return (
    <section className="skill">
      <h3 className="h3 skills-title">{title}</h3>

      <ul className="skills-list content-card">
        {skills.map((skill, index) => (
          <li key={index} className="skills-item">
            <div className="title-wrapper">
              <h5 className="h5">{skill.name}</h5>
              <data value={skill.value}>{skill.value}%</data>
            </div>

            <div className="skill-progress-bg">
              <div
                className="skill-progress-fill"
                style={{ width: `${skill.value}%` }}
              ></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SkillsSection;
