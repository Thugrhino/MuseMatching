import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ProfileDetails from './pages/ProfileDetails';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import Safety from './pages/Safety';
import Support from './pages/Support';
import More from './pages/More';
import MyProfile from "./pages/MyProfile";
import Chat from "./components/Chat/Chat";
import SongMatching from './pages/SongMatching';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile-details" element={<ProfileDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/support" element={<Support />} />
        <Route path="/more" element={<More />} />
        <Route path="/myprofile" element={<MyProfile />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/song-matching" element={<SongMatching />} />
      </Routes>
    </Router>
  );
}

export default App;



