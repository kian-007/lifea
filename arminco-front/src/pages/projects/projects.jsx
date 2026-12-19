import React from "react";
import { Link } from "react-router-dom";
import "./projects.css";

const Projects = () => {
  const projectItems = [
    {
      label: "Residential",
      fa: "مسکونی و ویلا",
      path: "/projects/residential",
    },
    { label: "Commercial", fa: "تجاری و اداری", path: "/projects/commercial" },
    {
      label: "Interior Design",
      fa: "طراحی داخلی",
      path: "/projects/interior-design",
    },
    {
      label: "Landscape",
      fa: "محوطه‌سازی و طراحی منظر",
      path: "/projects/landscape",
    },
    {
      label: "Renovation",
      fa: "بازسازی و نوسازی",
      path: "/projects/renovation",
    },
    {
      label: "Concept Design",
      fa: "طراحی مفهومی",
      path: "/projects/concept-design",
    },
    {
      label: "Facade Design",
      fa: "طراحی نما",
      path: "/projects/facade-design",
    },
  ];

  return (
    <div className="projects">
      <div className="projectItems">
        <ul className="submenu">
          {projectItems.map((item, index) => (
            <li key={item.path} style={{ "--i": index }}>
              <Link to={item.path} className="sub-link">
                {item.label}
                <br />
                <small style={{ fontSize: "10px" }}>{item.fa}</small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Projects;
