import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  name: String,
  avatar: String,
  watchHistory: [
    {
      movieId: String,
      progress: Number,
    },
  ],
});

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  profiles: [ProfileSchema],
  country: String,
});

export default mongoose.model("User", UserSchema);