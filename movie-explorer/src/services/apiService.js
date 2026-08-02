import Axios from "axios";

const apikey = import.meta.env.VITE_API_KEY;
const basUrl = import.meta.env.VITE_BASE_URL;

//Trending Movies
export const fetchTrendingMovies = async () => {
  try {
    const res = await Axios.get(
      `${basUrl}/trending/movie/day?api_key=${apikey}&&language=en-Us`,
    );

    return res.data.results;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
  }
};

// Popular Movies
export const fetchPopularMovies = async (page = 1) => {
  try {
    const res = await Axios.get(
      `${basUrl}/movie/popular?api_key=${apikey}&language=en-US&page=${page}`,
    );

    return res.data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
  }
};

// single movie details
export const getMovieDetails = async (id) => {
  try {
    let res = await Axios.get(
      `${basUrl}/movie/${id}?api_key=${apikey}&language=en-US`
    );
    return res.data;
  } catch (error) {
    console.error(error, "Error fetching movie details:");
  }
};
