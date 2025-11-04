import React, { useState } from 'react';
import './ProfileDetails.css'; // Import the CSS file
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProfileDetails = () => {
  const navigate = useNavigate();
  const [details, setDetails] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    location: '',
    orientation: '',
    music: '',
    hobbies: '',
    smoking: '',
    drinking: '',
    diet: '',
    relationship: '',
    education: '',
    profession: '',
    bio: ''
  });
  const [file, setFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [songs, setSongs] = useState([]);

  const handleChange = (e) => {
    setDetails({
      ...details,
      [e.target.name]: e.target.value
    });
  };

  const fetchSongs = async () => {
    const clientId = "f0053b3d0ec04ccea08db467a0511d66";
    const clientSecret = "2ddac763fdf64aa881374227595198de";

    const tokenResponse = await axios.post(
      "https://accounts.spotify.com/api/token",
      new URLSearchParams({ grant_type: "client_credentials" }),
      {
        headers: {
          Authorization: `Basic ${btoa(clientId + ":" + clientSecret)}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    const response = await axios.get(
      `https://api.spotify.com/v1/search?q=${searchQuery}&type=track&limit=5`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    setSongs(response.data.tracks.items);
  };

  const handleSelectSong = (song) => {
    setDetails({ ...details, favoriteSong: song.name });
    localStorage.setItem("favoriteSong", JSON.stringify(song));
    setSongs([]);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'image/jpeg' || selectedFile.type === 'image/png')) {
      setFile(selectedFile);
    } else {
      alert('Please upload a valid image file (JPEG or PNG).');
      e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (!details.name) {
      alert("Please enter your name.");
      return;
    }
  
    localStorage.setItem('profileName', details.name);
  
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        localStorage.setItem('profilePic', reader.result);
        navigate('/dashboard');
      };
    } else {
      alert('Please upload a profile picture.');
    }
  };

  return (
    <motion.div 
      className="profile-details-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Tell Us About Yourself</h2>
      <form onSubmit={handleSubmit}>
        <div className="profile-details-input-group">
          <input type="text" name="name" placeholder=" " value={details.name} onChange={handleChange} required />
          <label>Name</label>
        </div>

        <div className="profile-details-input-group">
          <input type="number" name="age" placeholder=" " value={details.age} onChange={handleChange} required />
          <label>Age</label>
        </div>

        <div className="profile-details-input-group">
          <select name="gender" value={details.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          
        </div>

        <div className="profile-details-input-group">
          <input type="text" name="height" placeholder=" " value={details.height} onChange={handleChange} required />
          <label>Height (e.g., 5'7)</label>
        </div>

        <div className="profile-details-input-group">
          <input type="text" name="location" placeholder=" " value={details.location} onChange={handleChange} required />
          <label>Location</label>
        </div>

        {/* Convert these fields into dropdown menus */}
        <div className="profile-details-input-group">
          <select name="smoking" value={details.smoking} onChange={handleChange}>
            <option value="">Select Smoking Habit</option>
            <option value="non-smoker">Non-Smoker</option>
            <option value="occasional">Occasional</option>
            <option value="regular">Regular Smoker</option>
          </select>
          
        </div>

        <div className="profile-details-input-group">
          <select name="drinking" value={details.drinking} onChange={handleChange}>
            <option value="">Select Drinking Habit</option>
            <option value="non-drinker">Non-Drinker</option>
            <option value="occasional">Occasional</option>
            <option value="regular">Regular Drinker</option>
          </select>
          
        </div>

        <div className="profile-details-input-group">
          <select name="diet" value={details.diet} onChange={handleChange}>
            <option value="">Select Diet Preference</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
          
        </div>

        <div className="profile-details-input-group">
          <select name="relationship" value={details.relationship} onChange={handleChange}>
            <option value="">Looking For</option>
            <option value="friendship">Friendship</option>
            <option value="relationship">Relationship</option>
            <option value="casual">Casual Dating</option>
          </select>
          
        </div>

        {/* Remaining Fields */}
        <div className="profile-details-input-group">
          <input type="text" name="education" placeholder=" " value={details.education} onChange={handleChange} />
          <label>Education</label>
        </div>

        <div className="profile-details-input-group">
          <input type="text" name="profession" placeholder=" " value={details.profession} onChange={handleChange} />
          <label>Profession</label>
        </div>

        <div className="profile-details-input-group">
          <input type="text" placeholder="Search for a song..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && fetchSongs()} />
          <button type="button" onClick={fetchSongs}>Search</button>
        </div>

        {songs.length > 0 && (
          <ul className="song-list">
            {songs.map((song) => (
              <li key={song.id} onClick={() => handleSelectSong(song)}>
                {song.name} - {song.artists[0].name}
              </li>
            ))}
          </ul>
        )}

        {details.favoriteSong && (
          <div className="selected-song">
            <p>Favorite Song: {details.favoriteSong}</p>
          </div>
        )}

        <div className="profile-details-input-group">
          <textarea name="bio" placeholder=" " value={details.bio} onChange={handleChange} />
          <label>Tell us about yourself</label>
        </div>

        {/* File Upload */}
        <div className="profile-details-input-group">
          <input type="file" name="file" accept=".jpg, .jpeg, .png" onChange={handleFileChange} />
          <label>Upload a Profile Picture (JPEG or PNG)</label>
        </div>

        <motion.button 
          type="submit" 
          className="save-details-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Save Details
        </motion.button>
      </form>
    </motion.div>
  );
};

export default ProfileDetails;
