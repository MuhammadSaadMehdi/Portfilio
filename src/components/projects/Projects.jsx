import React from "react";

const Projects = ({ data }) => {
  return (
   <div>
    <li class="project-item  active" data-filter-item data-category="web development">
              <a href="#">

                <figure class="project-img">
                  <div class="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src={data.image} alt={data.title} loading="lazy"/>
                </figure>

                <h3 class="project-title">{data.title}</h3>

                <p class="project-category">{data.description}</p>

              </a>
            </li>
   </div>
  );
};

export default Projects;
