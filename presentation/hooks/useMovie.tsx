import { getMotiveByIdAction } from "@/core/actions/movie/get-movie-by-id.action";
import { getMovieCastAction } from "@/core/actions/movie/get-movie-cast.action";
import { useQuery } from "@tanstack/react-query";

const useMovie = (id: number) => {
  const movieQuery = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMotiveByIdAction(id),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  const castQuery = useQuery({
    queryKey: ["movie", id, "cast"],
    queryFn: () => getMovieCastAction(id),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  return {
    movieQuery,
    castQuery,
  };
};

export default useMovie;
