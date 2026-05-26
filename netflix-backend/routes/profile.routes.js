const express = require("express");
const router = express.Router();

const {
  createProfile,
  getProfiles,
} = require("../controllers/profile.controller");

// ➕ CREATE PROFILE
router.post("/", createProfile);

// 📥 GET PROFILES BY USER ID
router.get("/:userId", getProfiles);

module.exports = router;