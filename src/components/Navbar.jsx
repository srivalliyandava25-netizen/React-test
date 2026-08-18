import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="brand">SmartTask</div>
      <div className="nav-links">
        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>
        <NavLink to="/task" className={linkClass}>
          Tasks
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <NavLink to="/taskform" className={linkClass}>
          Add Task
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
