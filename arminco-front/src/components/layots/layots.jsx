import React from "react";
import "./layots.css";
import Footer from "../footer/footer";
import Header from "../header/header";
import { useLocation, Outlet } from "react-router-dom";

const Layots = ({ children }) => {
  const { pathname } = useLocation();
  const isHome = pathname === "/home" || pathname === "/";

  return (
    <div className={`layots ${isHome ? "isHome" : ""}`}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layots;
