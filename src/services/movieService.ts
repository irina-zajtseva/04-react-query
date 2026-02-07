import axios from "axios";
import type { Movie } from "../types/movie";
const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

interface FetchMovies {
  results: Movie[];
  total_pages: number;
}
interface FetchMoviesResponse {
  movies: Movie[];
  totalPages: number;
}

export async function fetchMovies(
  query: string,
  page: number = 1,
): Promise<FetchMoviesResponse> {
  const options = {
    method: "GET",
    url: "https://api.themoviedb.org/3/search/movie",
    params: {
      query: query,
      include_adult: false,
      language: "en-US",
      page: page,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${TMDB_TOKEN}`,
    },
  };
  const { data } = await axios.request<FetchMovies>(options);
  return {
    movies: data.results,
    totalPages: data.total_pages,
  };
}