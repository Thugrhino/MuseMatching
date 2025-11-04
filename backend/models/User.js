import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },

    name: { type: String, required: true },
    age: { type: Number },
    gender: { type: String },
    height: { type: String },
    orientation: { type: String },
    bio: { type: String },

    smoking: { type: String },
    drinking: { type: String },
    diet: { type: String },
    relationship: { type: String },
    education: { type: String },
    profession: { type: String },
    hobbies: [{ type: String }],

    music: {
      genres: [{ type: String }],
      artists: [{ type: String }],
      favoriteSong: { type: String },
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },

    profilePic: { type: String },
    matches: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

userSchema.index({ location: "2dsphere" });

const User = mongoose.model("User", userSchema);

export default User;
