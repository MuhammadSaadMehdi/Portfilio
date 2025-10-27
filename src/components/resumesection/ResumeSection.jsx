
import React from "react";
import Timeline from "../timeline/TimeLine";

const ResumeSection = ({ title, icon, data }) => {
  return (
    <section className="timeline">
      <div className="title-wrapper">
        <div className="icon-box">
          <ion-icon name={icon}></ion-icon>
        </div>
        <h3 className="h3">{title}</h3>
      </div>

      <Timeline items={data} />
    </section>
  );
};

export default ResumeSection;
