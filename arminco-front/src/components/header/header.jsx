import React from "react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";

const Header = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/home" || pathname === "/";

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

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const navbar = document.getElementById("navbar");
      if (!navbar) return;
      navbar.classList.toggle("scrolled", window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  return (
    <div className="header">
      <div id="navbar">
        <p>
          <Link to="/home" className="header-link">
            Home
          </Link>
        </p>
        <div className="menu-item">
          <p>
            <Link className="header-link">Project</Link>
          </p>

          <ul className="submenu">
            {projectItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="sub-link">
                  {item.label}
                  <br />
                  <small style={{ fontSize: "10px" }}>{item.fa}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p>
          <Link to="/about" className="header-link">
            About
          </Link>
        </p>
        <p>
          <Link to="/music" className="header-link">
            Music
          </Link>
        </p>
        <p>
          <Link to="/contact" className="header-link">
            Contact
          </Link>
        </p>
      </div>
      {isHome && (
        <span>
          <p>You have to be there to feel it,</p>
          <p style={{ marginLeft: "240px" }}>
            and you have to feel it to understand it.
          </p>
        </span>
      )}
    </div>
  );
};

export default Header;
