import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
  };
  return (
    <nav>
      <img
        src="https://media.licdn.com/dms/image/v2/D560BAQGaaoFUDzR6YQ/company-logo_100_100/B56ZhCElSyHcAQ-/0/1753455154838?e=1759968000&v=beta&t=IHKXAnoACIzcDdfUt9Ft4V4r2aWcEQOig7FXwDhoiFo"
        alt="Brainv Technoligies logo"
        className="logo"
      />
      <ul>
        <li>
          <NavLink to="/attendence" className="navlink">
            Mark Attendence
          </NavLink>
        </li>
        <li>
          <NavLink to="/summary" className="navlink">
            Attendence Summary
          </NavLink>
        </li>
      </ul>
      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
