import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    height: { type: String },
    location: { type: String },
    orientation: { type: String },
    
    // 🎵 Music object with song details from Spotify
    music: {
      favoriteSong: { type: String },
      artist: { type: String },
      album: { type: String },
      image: { type: String },
      preview: { type: String },
      spotifyUrl: { type: String },
    },

    hobbies: [{ type: String }],
    smoking: { type: String },
    drinking: { type: String },
    diet: { type: String },
    relationship: { type: String },
    education: { type: String },
    profession: { type: String },
    bio: { type: String },
    favoriteSong: { type: String },

    // 📍 Coordinates for location-based matching
    coordinates: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] },
    },

    // 🧠 AI embedding vector for smart matching
    embedding: {
      type: [Number],
      default: [],
    },
  },
  { timestamps: true }
);

// for geospatial queries
profileSchema.index({ coordinates: "2dsphere" });

export default mongoose.model("Profile", profileSchema);
