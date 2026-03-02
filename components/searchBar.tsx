import { icons } from "@/constants/icons";
import { Image, TextInput, View } from "react-native";

type SearchBarType = {
  onPress?: () => void;
  placeholder: string;
};

export default function SearchBar({ onPress, placeholder }: SearchBarType) {
  return (
    <View className="flex-row gap-4 items-center px-10 py-4">
      <Image
        source={icons.search}
        tintColor={"#C8D8EE"}
        className="size-7"
        resizeMode="contain"
      />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        onChangeText={() => {}}
        value=""
        placeholderTextColor={"#C8D8EE"}
        className="text-xl ml-2"
      />
    </View>
  );
}
