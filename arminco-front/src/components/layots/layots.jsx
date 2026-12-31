import React from "react";
import "./layots.css";
import Footer from "../footer/footer";
import Header from "../header/header";
import { useLocation, Outlet } from "react-router-dom";

const Layots = ({ children }) => {
  const { pathname } = useLocation();
  const isHome = pathname === "/home" || pathname === "/";
  const isProjects = pathname === "/projects";
  const isMusic = pathname === "/music";

  return (
    <div
      className={`layots ${isHome ? "isHome" : ""} ${isProjects ? "isProjects" : ""} ${isMusic ? "isMusic" : ""}`}
    >
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layots;
