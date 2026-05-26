const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "cf80986e963962fb06f788c95da82123";

async function fetchFromAPI(endpoint: string) {
  const res = await fetch(`${BASE_URL}${endpoint}&api_key=${API_KEY}`);
  const data = await res.json();
  return data.results;
}

export const fetchTrending = async () =>
  fetchFromAPI("/trending/movie/week?");

export const fetchAction = async () =>
  fetchFromAPI("/discover/movie?with_genres=28");

export const fetchComedy = async () =>
  fetchFromAPI("/discover/movie?with_genres=35");



