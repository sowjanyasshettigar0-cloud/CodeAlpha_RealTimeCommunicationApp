import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav>
      <h2>CodeAlpha Meet</h2>
      <div className="nav-right">
        {user ? (
          <>
            <span>Hi {user.name}</span>
            <button className="nav-button" onClick={logout}>Logout</button>
          </>
        ) : (
          "Home | Meeting | Profile"
        )}
      </div>
    </nav>
  );
}

export default Navbar;
