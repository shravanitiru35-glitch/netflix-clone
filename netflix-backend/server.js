const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const profileRoutes = require("./routes/profile.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/profiles", profileRoutes);

// MongoDB connection
mongoose
  .connect(
    "mongodb+srv://shravanitiru35_db_user:JkP526hym9sRRFGc@cluster0.cbnnxjb.mongodb.net/netflix-clone?retryWrites=true&w=majority"
  )
  .then(() => console.log("MongoDB Connected 🚀"))
  .catch((err) => console.log("DB Error:", err));

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});