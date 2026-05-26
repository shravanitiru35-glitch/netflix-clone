const Profile = require("../models/profile.model");

// ➕ CREATE PROFILE
const createProfile = async (req, res) => {
  try {
    const { name, avatar, userId, pin } = req.body;

    const newProfile = await Profile.create({
      name,
      avatar,
      userId,
      pin,
      watchHistory: [],
    });

    res.status(201).json({
      success: true,
      profile: newProfile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 📥 GET ALL PROFILES FOR A USER
const getProfiles = async (req, res) => {
  try {
    const { userId } = req.params;

    const profiles = await Profile.find({ userId });

    res.status(200).json({
      success: true,
      profiles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createProfile,
  getProfiles,
};