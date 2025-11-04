import React, { useState } from "react";
import "./MyProfile.css";
import DefaultProfilePicture from "../assets/DefaultProfilePicture.png"; // Import default image

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Cow San");
  const [profileImage, setProfileImage] = useState(DefaultProfilePicture);

  // Handle name change
  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  // Handle profile picture change
  const handleProfileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  // Remove profile picture (reset to default)
  const handleRemoveProfile = () => {
    setProfileImage(DefaultProfilePicture);
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="header">
          {/* Profile Picture Display */}
          <label className="profile-img-label">
            <input
              type="file"
              accept="image/*"
              onChange={handleProfileChange}
              hidden
              disabled={!isEditing} // Disable file input if not editing
            />
            <img src={profileImage} alt="Profile" className="profile-img" />
          </label>

          {/* Show profile options only in edit mode */}
          {isEditing && (
            <div className="profile-options">
              <button
                className="change-pic-btn"
                onClick={() => document.querySelector('.profile-img-label input').click()}
              >
                Change Picture
              </button>
              <button className="remove-pic-btn" onClick={handleRemoveProfile}>
                Remove Picture
              </button>
            </div>
          )}

          <div className="name-section">
            {isEditing ? (
              <input type="text" value={name} onChange={handleNameChange} className="name-input" />
            ) : (
              <h2>Welcome, {name}</h2>
            )}
          </div>
        </div>

        <div className="form-section">
          <div className="left">
            <label>Name</label>
            <input type="text" value={name} onChange={handleNameChange} disabled={!isEditing} />

            <label>Age</label>
            <input type="text" placeholder="" disabled={!isEditing} />

            <label>Gender</label>
            <select disabled={!isEditing}>
              <option>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <label>Height</label>
            <input type="text" placeholder="" disabled={!isEditing} />

            <label>State</label>
            <input type="text" placeholder="" disabled={!isEditing} />

            <label>City</label>
            <input type="text" placeholder="" disabled={!isEditing} />

            <label>Sexual Orientation</label>
            <select disabled={!isEditing}>
              <option>Sex</option>
              <option>Straight</option>
              <option>Gay</option>
              <option>Bisexual</option>
              <option>Other</option>
            </select>
          </div>

          <div className="right">
            <label>Favorite Music Genre</label>
            <input type="text" placeholder="Genre" disabled={!isEditing} />

            <label>Hobbies And Interest</label>
            <input type="text" placeholder="" disabled={!isEditing} />

            <label>Smoking Habit</label>
            <select disabled={!isEditing}>
              <option>Choose Habit</option>
              <option>Non-Smoker</option>
              <option>Occasional</option>
              <option>Regular Smoker</option>
            </select>

            <label>Drinking Habit</label>
            <select disabled={!isEditing}>
              <option>Choose Habit</option>
              <option>Non-Drinker</option>
              <option>Social Drinker</option>
              <option>Frequent Drinker</option>
            </select>

            <label>Looking For</label>
            <select disabled={!isEditing}>
              <option>Choose Preference</option>
              <option>Friendship</option>
              <option>Relationship</option>
              <option>Casual Dating</option>
            </select>

            <label>Education</label>
            <input type="text" placeholder="" disabled={!isEditing} />

            <label>Profession</label>
            <input type="text" placeholder="" disabled={!isEditing} />
          </div>
        </div>

        <div className="bio-section">
          <label>Bio</label>
          <textarea placeholder="Tell us about yourself..." disabled={!isEditing}></textarea>
        </div>

        <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
