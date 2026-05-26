import { useEffect, useState } from "react";

import axios from "../api/axios";

// MOVIE TYPE
export type Movie = {
  id: number;
  title?: string;
  name?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string;
  backdrop_path?: string;
};

const useMovies = (fetchUrl: string) => {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(fetchUrl);

      setMovies(response.data.results);
    };

    fetchData();
  }, [fetchUrl]);

  return movies;
};

export default useMovies;