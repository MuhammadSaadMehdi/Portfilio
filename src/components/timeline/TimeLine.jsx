// components/Timeline.jsx
import React from "react";

const Timeline = ({ items }) => {
  return (
    <ol className="timeline-list">
      {items.map((item, index) => (
        <li key={index} className="timeline-item">
          <h4 className="h4 timeline-item-title">{item.title}</h4>
          <span>{item.year}</span>
          <p className="timeline-text">{item.description}</p>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;
