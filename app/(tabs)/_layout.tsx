import TabBarIcon from "@/components/tabIcon";
import { icons } from "@/constants/icons";
import { Tabs } from "expo-router";

export default function _Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0E2B39",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 35,
          overflow: "hidden",
          height: 50,
          position: "absolute",
          borderWidth: 1,
          borderColor: "#0E2B39",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabBarIcon title="Home" icon={icons.home} focused={focused} />
            );
          },
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabBarIcon
                title="Search"
                icon={icons.search}
                focused={focused}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabBarIcon title="Saved" icon={icons.saved} focused={focused} />
            );
          },
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabBarIcon
                title="Profile"
                icon={icons.profile}
                focused={focused}
              />
            );
          },
        }}
      />
    </Tabs>
  );
}
