// src/spotifyService.js
import axios from 'axios';

let accessToken = '';

// Get Spotify Access Token (Client Credentials Flow)
const getAccessToken = async () => {
  if (accessToken) return accessToken; // Reuse the token if it exists
  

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

    accessToken = response.data.access_token;
    return accessToken;
  } catch (error) {
    console.error('Error fetching Spotify access token:', error);
    return null;
  }
};

// Search for Songs on Spotify
export const searchSpotifySongs = async (query) => {
  const token = await getAccessToken();
  if (!token) return [];

  try {
    const response = await axios.get(
      `https://api.spotify.com/v1/search?q=${query}&type=track&limit=5`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.tracks.items;
  } catch (error) {
    console.error('Error fetching songs:', error);
    return [];
  }
};
