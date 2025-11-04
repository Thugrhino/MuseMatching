// src/pages/SignUp.js
import React, { useState } from "react";
import "./SignUp.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import API from "../api"; // 🪄 add the API helper

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const goToProfileDetails = () => {
    navigate("/profile-details");
  };

  // ✨ Updated signup function
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!email || !username || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await API.post("/auth/signup", {
        name: username,
        email,
        password,
      });

      // 🪄 Store token and user info locally
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Signup successful! 🎉");
      goToProfileDetails();
    } catch (err) {
      console.error("Signup error:", err);
      alert(err.response?.data?.msg || "Signup failed, please try again.");
    }
  };

  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <motion.div
      className="signup-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="signup-box">
        <h1 className="signup-title">Create an Account</h1>
        <form onSubmit={handleSignUp}>
          <div className="input-group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Email</label>
          </div>
          <div className="input-group">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <label>Username</label>
          </div>
          <div className="input-group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label>Password</label>
          </div>
          <motion.button
            type="submit"
            className="signup-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign Up
          </motion.button>
        </form>

        <div className="separator">OR</div>

        <div className="social-buttons">
          <button className="google-btn">Sign in with Google</button>
          <button className="facebook-btn">Sign in with Facebook</button>
        </div>

        <p className="login-link">
          Already have an account? <span onClick={goToLogin}>Login</span>
        </p>
      </div>
    </motion.div>
  );
};

export default SignUp;
