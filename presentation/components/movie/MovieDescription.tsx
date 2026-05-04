import { Formatter } from "@/config/helpers/formatter";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

interface Props {
  movie: CompleteMovie;
}

const MovieDescription = ({ movie }: Props) => {
  return (
    <View className="mx-5">
      <View className="flex flex-row">
        <View className="flex flex-row gap-x-1">
          <Ionicons
            name="star-sharp"
            size={18}
            color="#FFCB00"
            className="self-center"
          />
          <Text className="text-lg font-medium">{movie.rating}</Text>
        </View>
        <Text className="text-lg font-medium">
          {" "}
          - {movie.genres.join(", ")}
        </Text>
      </View>
      <Text className="text-xl font-bold mt-5">Historia</Text>
      <Text className="font-normal mt-1">{movie.description}</Text>
      <Text className="font-bold text-2xl mt-1">
        {Formatter.currency(movie.budget)}
      </Text>
    </View>
  );
};

export default MovieDescription;
