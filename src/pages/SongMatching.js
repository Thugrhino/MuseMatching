import React, { useState } from "react";
import axios from "axios";
import "./SongMatching.css";

const SongMatching = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);

  const fetchSongs = async () => {
    const clientId = "f0053b3d0ec04ccea08db467a0511d66";
    const clientSecret = "2ddac763fdf64aa881374227595198de";

    // Get Spotify API token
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

    // Search for songs
    const response = await axios.get(
      `https://api.spotify.com/v1/search?q=${searchQuery}&type=track&limit=5`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    setSongs(response.data.tracks.items);
  };

  const handleSelectSong = (song) => {
    setSelectedSong(song);
    setSongs([]); // ✅ Clears the song list after selection
    localStorage.setItem("selectedSong", JSON.stringify(song));
  };

  return (
    <div className="song-matching">
      <h2>Find Your Match Through Music</h2>

      {/* ✅ Search Input */}
      <input
  type="text"
  placeholder="Search for a song..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  onKeyDown={(e) => e.key === "Enter" && fetchSongs()} // ✅ Pressing Enter triggers search
  className="song-search-input"
/>

      <button onClick={fetchSongs} className="search-btn">Search</button>

      {/* ✅ Show Search Results */}
      <ul className="song-list">
        {songs.map((song) => (
          <li key={song.id} className="song-item" onClick={() => handleSelectSong(song)}>
            <img src={song.album.images[0].url} alt={song.name} className="song-image" />
            <div>
              <strong>{song.name}</strong> - {song.artists[0].name}
            </div>
          </li>
        ))}
      </ul>

      {/* ✅ Show Selected Song */}
      {selectedSong && (
        <div className="selected-song">
          <h3>Selected Song</h3>
          <img src={selectedSong.album.images[0].url} alt={selectedSong.name} />
          <p>{selectedSong.name} - {selectedSong.artists[0].name}</p>
          <audio controls>
            <source src={selectedSong.preview_url} type="audio/mp3" />
            Your browser does not support audio.
          </audio>
        </div>
      )}
    </div>
  );
};

export default SongMatching;
