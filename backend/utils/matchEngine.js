// utils/matchEngine.js
import Profile from "../models/Profile.js";
import mongoose from "mongoose";

/**
 * Calculate similarity score between two users
 */
const calculateMatchScore = (user, other) => {
  let score = 0;

  // 🎵 Music similarity
  if (user.music?.favoriteSong && other.music?.favoriteSong) {
    const songMatch =
      user.music.favoriteSong.toLowerCase() ===
      other.music.favoriteSong.toLowerCase();
    if (songMatch) score += 20;
  }

  // 🎧 Artist similarity
  if (user.music?.artist && other.music?.artist) {
    const sharedArtist = user.music.artist
      .split(",")
      .map(a => a.trim().toLowerCase())
      .some(a => other.music.artist.toLowerCase().includes(a));
    if (sharedArtist) score += 15;
  }

  // 💬 Bio / hobbies intersection
  if (Array.isArray(user.hobbies) && Array.isArray(other.hobbies)) {
    const overlap = user.hobbies.filter(h =>
      other.hobbies.includes(h)
    ).length;
    score += overlap * 5;
  }

  // 🌎 Distance (closer = more points)
  if (user.coordinates && other.coordinates) {
    const [x1, y1] = user.coordinates.coordinates;
    const [x2, y2] = other.coordinates.coordinates;
    const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
    if (dist < 0.1) score += 15;
    else if (dist < 0.5) score += 10;
    else if (dist < 1) score += 5;
  }

  // ❤️ Lifestyle habits (smoking/drinking)
  if (user.smoking && user.smoking === other.smoking) score += 10;
  if (user.drinking && user.drinking === other.drinking) score += 10;

  return score;
};

/**
 * Find top N matches for the logged-in user
 */
export const findMatches = async (userId, limit = 5) => {
  const userProfile = await Profile.findOne({ userId });
  if (!userProfile) throw new Error("User profile not found");

  // get all other profiles
  const allProfiles = await Profile.find({
    userId: { $ne: new mongoose.Types.ObjectId(userId) },
  });

  // calculate match scores
  const scored = allProfiles.map(p => ({
    profile: p,
    score: calculateMatchScore(userProfile, p),
  }));

  // sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // return top results
  return scored.slice(0, limit).map(s => ({
    id: s.profile.userId,
    name: s.profile.name,
    score: s.score,
    music: s.profile.music,
    hobbies: s.profile.hobbies,
    bio: s.profile.bio,
  }));
};
