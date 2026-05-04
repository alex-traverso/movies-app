import MovieCast from "@/presentation/components/movie/MovieCast";
import MovieDescription from "@/presentation/components/movie/MovieDescription";
import MovieHeader from "@/presentation/components/movie/MovieHeader";
import useMovie from "@/presentation/hooks/useMovie";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

const MovieScreen = () => {
  const { id } = useLocalSearchParams();

  const { movieQuery, castQuery } = useMovie(+id);

  if (
    movieQuery.isLoading ||
    !movieQuery.data ||
    castQuery.isLoading ||
    !castQuery.data
  ) {
    return (
      <View className="flex flex-1 justify-center items-center">
        <Text className="mb4">Cargando contenido...</Text>
        <ActivityIndicator color="purple" size={30} />
      </View>
    );
  }

  const { title, originalTitle, poster } = movieQuery.data;

  return (
    <ScrollView>
      <MovieHeader
        title={title}
        originalTitle={originalTitle}
        poster={poster}
      />

      <MovieDescription movie={movieQuery.data} />

      <MovieCast cast={castQuery.data} />
    </ScrollView>
  );
};

export default MovieScreen;
