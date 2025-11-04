import React, { useState } from 'react';
import './Login.css';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
  };

  const goToSignUp = () => {
    navigate('/signup');
  };

  return (
    <motion.div 
      className="login-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="login-box">
        <h1 className="login-title">Welcome Back!</h1>
        <form onSubmit={handleLogin}>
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
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <label>Password</label>
          </div>
          <motion.button 
            type="submit"
            className="login-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
          <p className="forgot-password">
            <span onClick={() => alert('Forgot Password? Feature Coming Soon!')}>
              Forgot Password?
            </span>
          </p>
        </form>
        <p className="signup-link">
          Don't have an account? <span onClick={goToSignUp}>Sign Up</span>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;
