const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    userId: {
      type: String,
      required: true,
    },

    pin: {
      type: String,
      default: null,
    },

    watchHistory: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);