// components/Resume.jsx
import React from "react";
import ResumeSection from "../../components/resumesection/ResumeSection";
import SkillsSection from "../../components/skills/Skills";

const Resume = () => {
  const educationData = [
    {
      title: "University school of the arts",
      year: "2007 — 2008",
      description:
        "Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti...",
    },
    {
      title: "New york academy of art",
      year: "2006 — 2007",
      description:
        "Ratione voluptatem sequi nesciunt, facere quisquams facere menda ossimus...",
    },
    {
      title: "High school of art and design",
      year: "2002 — 2004",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate, quila voluptas mag odit aut fugit...",
    },
  ];

  const experienceData = [
    {
      title: "Creative director",
      year: "2015 — Present",
      description:
        "Nemo enim ipsam voluptatem blanditiis praesentium voluptum delenit atque corrupti...",
    },
    {
      title: "Art director",
      year: "2013 — 2015",
      description:
        "Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti...",
    },
    {
      title: "Web designer",
      year: "2010 — 2013",
      description:
        "Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti...",
    },
  ];

  const skillsData = [
    { name: "Web design", value: 80 },
    { name: "Graphic design", value: 70 },
    { name: "Branding", value: 90 },
    { name: "WordPress", value: 50 },
  ];

  return (
    <article className="resume active" data-page="resume">
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      {/* Reusable sections */}
      <ResumeSection title="Education" icon="book-outline" data={educationData} />
      <ResumeSection title="Experience" icon="briefcase-outline" data={experienceData} />
      <SkillsSection title="My Skills" skills={skillsData} />
    </article>
  );
};

export default Resume;
