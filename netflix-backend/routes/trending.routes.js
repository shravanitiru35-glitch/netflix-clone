import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.get("/:country", async (req, res) => {
  const country = req.params.country;

  const response = await fetch(
    `https://api.themoviedb.org/3/trending/movie/week?api_key=YOUR_KEY`
  );

  const data = await response.json();

  // simple mock “country logic”
  const shuffled = data.results.sort(() => Math.random() - 0.5);

  res.json(shuffled.slice(0, 10));
});

export default router;