// src/SongSearch.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SongSearch.css';

const SongSearch = () => {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState('');
  const [accessToken, setAccessToken] = useState('');

  // Get Spotify Access Token (Client Credentials Flow)
  useEffect(() => {
    const fetchAccessToken = async () => {
      const clientId = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
      const clientSecret = process.env.REACT_APP_SPOTIFY_CLIENT_SECRET;
      const authString = btoa(`${clientId}:${clientSecret}`);

      try {
        const response = await axios.post(
          'https://accounts.spotify.com/api/token',
          new URLSearchParams({ grant_type: 'client_credentials' }),
          {
            headers: {
              Authorization: `Basic ${authString}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          }
        );
        setAccessToken(response.data.access_token);
      } catch (error) {
        console.error('Error fetching Spotify access token:', error);
      }
    };

    fetchAccessToken();
  }, []);

  const searchSongs = async (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    if (query.length > 2 && accessToken) {
      try {
        const response = await axios.get(
          `https://api.spotify.com/v1/search?q=${query}&type=track&limit=5`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        setSongs(response.data.tracks.items);
      } catch (error) {
        console.error('Error fetching songs:', error);
      }
    } else {
      setSongs([]);
    }
  };

  const handleSongSelect = (song) => {
    setSelectedSong(`${song.name} by ${song.artists[0].name}`);
    setQuery('');
    setSongs([]);
  };

  return (
    <div className="song-search">
      <h2>Search for Your Most Relatable Song</h2>
      <form onSubmit={searchSongs} className="search-container">
        <input
          type="text"
          placeholder="Type a song name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>

      <ul className="song-results">
        {songs.map((song) => (
          <li key={song.id} onClick={() => handleSongSelect(song)}>
            <img src={song.album.images[2]?.url} alt={song.name} />
            <div>
              <strong>{song.name}</strong> by {song.artists[0].name}
            </div>
          </li>
        ))}
      </ul>

      {selectedSong && (
        <div className="selected-song">
          <strong>Selected Song:</strong> {selectedSong}
        </div>
      )}
    </div>
  );
};

export default SongSearch;
