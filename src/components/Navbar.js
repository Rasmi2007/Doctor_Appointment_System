import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
  <h2>HealthCare 🏥</h2>
  <div>
    <Link to="/home">Home</Link>
    <Link to="/doctors">Doctors</Link>
    <Link to="/dashboard">Dashboard</Link>
  </div>
</nav>
  );
}