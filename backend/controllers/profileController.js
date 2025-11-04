// controllers/profileController.js
import Profile from "../models/Profile.js";
import { fetchSongDetails, fetchAudioFeatures } from "../services/spotifyService.js";
import { generateEmbedding } from "../utils/embeddingEngine.js";

// 🪄 Create or Update Profile (Spotify + AI embedding)
export const saveProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = req.body;

    // 🎵 Fetch Spotify song info + audio features if favorite song provided
    if (data.favoriteSong && typeof data.favoriteSong === "string") {
      console.log("🎧 Fetching Spotify info for:", data.favoriteSong);

      const songInfo = await fetchSongDetails(data.favoriteSong);
      if (songInfo) {
        const audioFeatures = await fetchAudioFeatures(songInfo.id);

        data.music = {
          favoriteSong: songInfo.name,
          artist: songInfo.artist,
          album: songInfo.album,
          image: songInfo.image,
          preview: songInfo.preview,
          spotifyUrl: songInfo.spotifyUrl,
          audioFeatures: audioFeatures || {},
        };
      }
    }

    // 🧠 Build a text string that summarizes the user’s personality + song
    const textForEmbedding = `
      ${data.bio || ""}
      ${data.hobbies?.join(", ") || ""}
      ${data.music?.favoriteSong || ""}
      ${data.music?.artist || ""}
      ${data.music?.album || ""}
      ${data.education || ""}
      ${data.profession || ""}
      ${data.relationship || ""}
      ${data.orientation || ""}
    `.trim();

    // 🧩 Generate embedding from profile text + music context
    if (textForEmbedding.length > 10) {
      const embedding = await generateEmbedding(textForEmbedding);
      if (embedding?.length) data.embedding = embedding;
    }

    // 🔄 Create or update profile in MongoDB
    const profile = await Profile.findOneAndUpdate(
      { userId },
      { ...data, userId },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json({
      msg: "Profile saved successfully 💾 (Spotify + AI enhanced 🧠🎵)",
      profile,
    });
  } catch (err) {
    console.error("Profile save error:", err);
    res.status(500).json({ msg: "Server error while saving profile." });
  }
};

// 🩶 Fetch current user’s profile
export const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await Profile.findOne({ userId });

    if (!profile) {
      return res.status(404).json({ msg: "No profile found." });
    }

    res.json({ msg: "Profile fetched successfully 💫", profile });
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ msg: "Server error while fetching profile." });
  }
};
