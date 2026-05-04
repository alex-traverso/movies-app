import MainSlideshow from "@/presentation/components/movies/MainSlideshow";
import MovieHorizontalList from "@/presentation/components/movies/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks/useMovies";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();

  const { nowPlayingQuery, popularQuery, upcomingQuery, topRatedQuery } =
    useMovies();

  if (
    nowPlayingQuery.isLoading ||
    popularQuery.isLoading ||
    upcomingQuery.isLoading ||
    topRatedQuery.isLoading
  ) {
    return (
      <View className="justify-center items-center flex-1">
        <ActivityIndicator color="purple" size={40} />
      </View>
    );
  }

  return (
    <ScrollView>
      <View className="pb-10" style={{ paddingTop: safeArea.top * 2 }}>
        <Text className="text-4xl font-bold px-4 mb-2">Movies App</Text>

        <View className="gap-y-4">
          {/* Main Carousel */}
          <MainSlideshow movies={nowPlayingQuery.data ?? []} />

          {/* Popular */}
          <MovieHorizontalList
            title="Peliculas Populares"
            movies={popularQuery.data?.pages.flat() ?? []}
            loadNextPage={() => popularQuery.fetchNextPage()}
          />

          {/* Top Rated */}
          <MovieHorizontalList
            title="Mejores calificadas"
            movies={topRatedQuery.data?.pages.flat() ?? []}
            loadNextPage={() => topRatedQuery.fetchNextPage()}
          />
          {/* Coming soon */}
          <MovieHorizontalList
            title="Próximamente en cines"
            movies={upcomingQuery.data?.pages.flat() ?? []}
            loadNextPage={() => upcomingQuery.fetchNextPage()}
          />
          <MovieHorizontalList
            title="Próximamente en cines"
            movies={upcomingQuery.data?.pages.flat() ?? []}
            loadNextPage={() => upcomingQuery.fetchNextPage()}
          />
          <MovieHorizontalList
            title="Próximamente en cines"
            movies={upcomingQuery.data?.pages.flat() ?? []}
            loadNextPage={() => upcomingQuery.fetchNextPage()}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
