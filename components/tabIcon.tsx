import { images } from "@/constants/images";
import { Image, ImageBackground, Text, View } from "react-native";

interface tabBarIconProps {
  title: string;
  icon: any;
  focused: boolean;
}

function TabBarIcon({ title, icon, focused }: tabBarIconProps) {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-1 flex-row w-full gap-2 justify-center items-center min-w-[120px] min-h-[60px] mt-4 rounded-full overflow-hidden"
      >
        <Image source={icon} tintColor={"#151312"} />
        <Text className="text-secondary text-base font-semibold">{title}</Text>
      </ImageBackground>
    );
  }
  return (
    <View className="flex flex-1 justify-center items-center w-full mt-4">
      <Image source={icon} tintColor={"#A8B5DB"} />
    </View>
  );
}

export default TabBarIcon;
