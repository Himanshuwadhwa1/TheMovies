import SearchBar from "@/components/searchBar";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import { Image, ScrollView, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-primary justify-center items-center">
      <Image source={images.background} className="absolute top-0 w-full z-0" />
      <ScrollView
        className="flex-1 w-full"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image
          source={images.logo}
          className="w-24 h-24 mx-auto mt-16 rounded-full bg-blend-"
        />
        <View className="flex-1 mt-5">
          <SearchBar
            onPress={() => router.push("/search")}
            placeholder="Search For a movie"
          />
        </View>
      </ScrollView>
    </View>
  );
}
