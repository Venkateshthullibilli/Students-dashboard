import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/user/login", {
        email,
        password,
      });
      if (response.data.success) {
        navigate("/attendence");

        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleEmail = (event) => {
    setEmail(event.target.value);
  };

  const handlePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleSignup = () => {
    navigate("/signup");
  };

  return (
    <div className="login">
      <div className="login-page-container">
        <div className="college-name-container">
          <h1 className="college-name">Brainav Master's College</h1>
        </div>
        <form className="form-container" onSubmit={handleSubmit}>
          <div className="input-container">
            <label htmlFor="email">EMAIL</label>
            <input
              type="text"
              id="email"
              value={email}
              placeholder="Email"
              required
              onChange={handleEmail}
            />
          </div>
          <div className="input-container">
            <label htmlFor="password">PASSWORD</label>
            <input
              type="password"
              id="password"
              value={password}
              placeholder="Password"
              required
              onChange={handlePassword}
            />
          </div>
          {showSubmitError && (
            <p style={{ color: "red", textAlign: "center" }}>{error}</p>
          )}
          <button type="submit" className="login-tbn">
            Login
          </button>
        </form>
        <p className="signup-text">
          Don't you have an account{" "}
          <span className="span-signup-text" onClick={handleSignup}>
            Signup
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
