import React from 'react';
import './Landing.css'; // Import the CSS file
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect } from 'react';

const Landing = () => {
  const navigate = useNavigate();

  const goToLogin = () => {
    navigate('/login');
  };

  const goToSignUp = () => {
    navigate('/signup');
  };

  const controls = useAnimation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 50) {
        setIsScrolled(true);
        controls.start({ opacity: 0, y: -50 });
      } else {
        setIsScrolled(false);
        controls.start({ opacity: 1, y: 0 });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [controls]);

  return (
    <div className="landing-container">
      <nav className="landing-nav">
  <ul>
    <li><a href="/learn">Learn</a></li>
    <li><a href="/safety">Safety</a></li>
    <li><a href="/support">Support</a></li>
    <li><a href="/more">More</a></li>
  </ul>
</nav>
      <div className="landing-header">
        <button onClick={goToLogin} className="landing-login-btn">Login</button>
      </div>
      <motion.div 
        className="landing-main" 
        animate={controls} 
        transition={{ duration: 0.5 }} 
      >
        <h1 className="title">MuseMatching</h1>
        <p>Find your perfect match through music.</p>
        <button onClick={goToSignUp} className="landing-signup-btn">Create an Account</button>
      </motion.div>
    </div>
  );
};

export default Landing;