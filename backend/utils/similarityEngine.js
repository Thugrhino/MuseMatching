// utils/similarityEngine.js
import Profile from "../models/Profile.js";

/**
 * 💡 Calculates cosine similarity between two vectors
 * Returns a score between -1 (opposite) and 1 (identical)
 */
const cosineSim = (a, b) => {
  if (!a || !b || a.length !== b.length) return 0;
  const dot = a.reduce((s, v, i) => s + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
  const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
  return magA && magB ? dot / (magA * magB) : 0;
};

/**
 * 🧠 Calculates a hybrid similarity score that considers:
 * - AI embedding similarity (core personality / taste)
 * - Music match (bonus if both like the same artist/song)
 * - Optional location proximity (if coordinates exist)
 */
const computeHybridScore = (user, other) => {
  let score = cosineSim(user.embedding, other.embedding) * 0.7; // main weight

  // boost score for similar music taste
  if (
    user.music?.artist &&
    other.music?.artist &&
    user.music.artist.toLowerCase() === other.music.artist.toLowerCase()
  ) {
    score += 0.15;
  }

  if (
    user.music?.favoriteSong &&
    other.music?.favoriteSong &&
    user.music.favoriteSong.toLowerCase() ===
      other.music.favoriteSong.toLowerCase()
  ) {
    score += 0.1;
  }

  // bonus if both have close coordinates (roughly < 50km)
  if (user.coordinates && other.coordinates) {
    const [lon1, lat1] = user.coordinates.coordinates;
    const [lon2, lat2] = other.coordinates.coordinates;
    const R = 6371; // radius of Earth in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    if (distance < 50) score += 0.05;
  }

  return Number(score.toFixed(3));
};

/**
 * 🎯 Finds top-N similar profiles using hybrid AI + data features
 */
export const findSimilarProfiles = async (userId, topN = 5) => {
  const baseUser = await Profile.findOne({ userId });
  if (!baseUser?.embedding?.length) return [];

  const others = await Profile.find({ userId: { $ne: userId } });
  const ranked = [];

  for (const other of others) {
    if (!other.embedding?.length) continue;
    const score = computeHybridScore(baseUser, other);
    ranked.push({ profile: other, score });
  }

  ranked.sort((a, b) => b.score - a.score);
  return ranked.slice(0, topN);
};
