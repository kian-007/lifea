import React from "react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";

const Header = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/home" || pathname === "/";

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
            <Link to="/projects" className="header-link">
              Project
            </Link>
          </p>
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
