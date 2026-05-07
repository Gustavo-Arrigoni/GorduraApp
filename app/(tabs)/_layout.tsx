import AppBar from "@/components/app-bar";
import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        header: ({ route }) => {
          let title = "Home";
          if (route.name === "perfil") title = "Perfil";
          if (route.name === "config") title = "Configurações";
          return <AppBar title={title} />;
        },
        tabBarStyle: {
          backgroundColor: "#000000",
          borderTopWidth: 1,
          borderTopColor: "#333",
        },
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#aaa",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
        }}
      />

      <Tabs.Screen
        name="config"
        options={{
          title: "Configurações",
        }}
      />
    </Tabs>
  );
}