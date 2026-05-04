import { movieApi } from "@/core/api/movie-api";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { Options } from "./types/options.types";

export const upcomingMoviesAction = async ({
  page = 1,
  limit = 10,
}: Options) => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/upcoming", {
      params: {
        page: page,
        limit: limit,
      },
    });

    const movies = data.results.map((movie) =>
      MovieMapper.fromTheMovieDBToMovie(movie),
    );

    // console.log(movies);

    return movies;
  } catch (error) {
    console.log(error);
    throw "Cannot load now upcoming movies.";
  }
};
