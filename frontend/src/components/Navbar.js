import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          🏛️ Complaint<span>AI</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/submit">File Complaint</Link></li>
          <li><Link to="/complaints">All Complaints</Link></li>
          <li>
            <button className="btn-logout" onClick={handleLogout}>
              Logout ({user.name.split(" ")[0]})
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
