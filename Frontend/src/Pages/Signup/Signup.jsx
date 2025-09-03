import React, { useState } from "react";
import axios from "axios";
import "./Signup.css";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [res, setRes] = useState("");
  const navigate = useNavigate();
  const onSubmitForm = async (event) => {
    event.preventDefault();
    try {
      const resonse = await axios.post("http://localhost:5000/user/signup", {
        name,
        email,
        password,
      });
      setRes(resonse.data);
      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleName = (event) => {
    setName(event.target.value);
  };

  const handleEmail = (event) => {
    setEmail(event.target.value);
  };

  const handlePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleSignin = () => {
    navigate("/");
  };

  return (
    <div className="login">
      <div className="login-page-container">
        <div className="college-name-container">
          <h1 className="college-name">Brainav Master's College</h1>
        </div>
        <form className="form-container" onSubmit={onSubmitForm}>
          <div className="input-container">
            <label htmlFor="username">NAME</label>
            <input
              type="text"
              id="username"
              value={name}
              placeholder="Username"
              required
              onChange={handleName}
            />
          </div>
          <div className="input-container">
            <label htmlFor="email">EMAIL</label>
            <input
              type="email"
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
            <p style={{ color: "red", textAlign: "center" }}>{errorMsg}</p>
          )}
          <button type="submit" className="login-tbn">
            Signup
          </button>
        </form>
        <p className="signup-text">
          Already you have an account{" "}
          <span className="span-signup-text" onClick={handleSignin}>
            Signin
          </span>
        </p>
        {res.success === true && (
          <p
            style={{
              color: "green",
              fontFamily: "cursive",
              textAlign: "center",
            }}
          >
            {res.message}
          </p>
        )}
        {res.success === false && (
          <p
            style={{ color: "red", fontFamily: "cursive", textAlign: "center" }}
          >
            {res.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Signup;
