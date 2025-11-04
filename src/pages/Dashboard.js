import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import { motion } from 'framer-motion';
import { FaHeart, FaComments, FaUserCircle } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import Chat from '../components/Chat/Chat'; // Ensure Chat component is correctly imported
import SongMatching from './SongMatching';

const Dashboard = () => {
  const [userName, setUserName] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showChat, setShowChat] = useState(false); // State to toggle chat visibility
  const [showMatchesPopup, setShowMatchesPopup] = useState(false); // State for showing match list popup
  const navigate = useNavigate();

  // Sample match data (you can modify this to be dynamic)
  const matchedUsers = [
    { id: 1, name: 'John Doe', profilePic: '../assets/DefaultProfilePicture.png' },
    { id: 2, name: 'Jane Smith', profilePic: '../assets/DefaultProfilePicture.png' },
    { id: 3, name: 'Alex Johnson', profilePic: '../assets/DefaultProfilePicture.png' },
  ];

  useEffect(() => {
    const storedName = localStorage.getItem('profileName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Function to toggle match popup
  const toggleMatchesPopup = () => {
    setShowMatchesPopup(!showMatchesPopup);
  };

  return (
    <div className="dashboard-container">
      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="profile-section">
          <img src={localStorage.getItem('profilePic') || "https://via.placeholder.com/50"} alt="Profile" className="profile-pic" />
          {!isCollapsed && <p className="welcome-message">Hii {userName}</p>}
        </div>
        <nav className="nav-menu">
          <ul>
            <li title="Matches" onClick={toggleMatchesPopup}><FaHeart /></li> {/* Matches button now toggles match popup */}
            <li title="Messages" onClick={() => setShowChat(!showChat)}><FaComments /></li>
            <li title="My Profile" onClick={() => navigate("/MyProfile")}><FaUserCircle /></li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        {!showChat ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="content-section"
          >
            <h2>Say Hello</h2>
            <p>Looking to strike up a conversation? When you match with others, you can send them a message under “Matches”.</p>
            {/* SongMatching interface */}
            <SongMatching />
          </motion.div>
        ) : (
          <Chat /> // Show Chat component when Messages is clicked
        )}
      </main>

      {/* Matches Popup */}
      {showMatchesPopup && (
        <div className="matches-popup">
          <div className="popup-content">
            <h3>Matched Users</h3>
            <ul className="match-list">
              {matchedUsers.map(user => (
                <li key={user.id} className="match-item">
                  <img src={user.profilePic} alt={`${user.name} Profile`} className="match-profile-pic" />
                  <span>{user.name}</span>
                </li>
              ))}
            </ul>
            <button className="close-popup-btn" onClick={toggleMatchesPopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
