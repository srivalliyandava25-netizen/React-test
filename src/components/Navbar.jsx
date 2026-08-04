import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/task">Task</Link>
      <Link to="/about">About</Link>
      <Link to="/taskform">New Ticket</Link>
    </nav>
  );
}

export default Navbar;
