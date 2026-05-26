const API_KEY = "cf80986e963962fb06f788c95da82123";

export async function getTrailer(movieId: number) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`
  );

  const data = await res.json();

  const trailer = data.results.find(
    (video: any) => video.type === "Trailer"
  );

  return trailer?.key || null;
}
