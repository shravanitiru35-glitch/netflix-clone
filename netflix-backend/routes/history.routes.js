import express from "express";
import User from "../models/User.js";

const router = express.Router();

// add watch history
router.post("/:userId/:profileId", async (req, res) => {
  const { movieId, progress } = req.body;

  const user = await User.findById(req.params.userId);

  const profile = user.profiles.id(req.params.profileId);

  profile.watchHistory.push({ movieId, progress });

  await user.save();

  res.json(user);
});

// get history
router.get("/:userId/:profileId", async (req, res) => {
  const user = await User.findById(req.params.userId);

  const profile = user.profiles.id(req.params.profileId);

  res.json(profile.watchHistory);
});

export default router;