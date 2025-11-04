// backend/services/spotifyService.js
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

let accessToken = null;
let tokenExpiresAt = 0;

const getBasicAuthHeader = () =>
  `Basic ${Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString("base64")}`;

async function refreshTokenIfNeeded() {
  const now = Date.now();
  if (accessToken && now < tokenExpiresAt - 60_000) return accessToken; // still valid

  const resp = await axios.post(
    "https://accounts.spotify.com/api/token",
    new URLSearchParams({ grant_type: "client_credentials" }).toString(),
    {
      headers: {
        Authorization: getBasicAuthHeader(),
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  accessToken = resp.data.access_token;
  const expiresIn = resp.data.expires_in || 3600;
  tokenExpiresAt = now + expiresIn * 1000;
  return accessToken;
}

// returns top track info plus the track id
export const fetchSongDetails = async (query) => {
  try {
    const token = await refreshTokenIfNeeded();
    const resp = await axios.get(
      `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=1`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const track = resp.data.tracks.items[0];
    if (!track) return null;

    return {
      id: track.id,
      name: track.name,
      artist: track.artists.map((a) => a.name).join(", "),
      album: track.album.name,
      image: track.album.images?.[0]?.url || null,
      preview: track.preview_url || null,
      spotifyUrl: track.external_urls?.spotify || null,
    };
  } catch (err) {
    console.error("Spotify fetchSongDetails error:", err?.response?.data || err.message || err);
    return null;
  }
};

// fetch audio features for a track id (returns numeric object)
export const fetchAudioFeatures = async (trackId) => {
  if (!trackId) return null;
  try {
    const token = await refreshTokenIfNeeded();
    const resp = await axios.get(`https://api.spotify.com/v1/audio-features/${trackId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // pick a compact vector of useful features
    const f = resp.data;
    // normalize or keep raw; we'll use them as-is and handle normalization in matching
    return {
      danceability: f.danceability ?? null,
      energy: f.energy ?? null,
      speechiness: f.speechiness ?? null,
      acousticness: f.acousticness ?? null,
      instrumentalness: f.instrumentalness ?? null,
      liveness: f.liveness ?? null,
      valence: f.valence ?? null,
      tempo: f.tempo ?? null,
    };
  } catch (err) {
    console.error("Spotify fetchAudioFeatures error:", err?.response?.data || err.message || err);
    return null;
  }
};
