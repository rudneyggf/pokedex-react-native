import { Tabs } from "expo-router";
import { Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const homeIcon = require("../../assets/tab-home.png");
const listIcon = require("../../assets/pokedex-logo.png");
const aboutIcon = require("../../assets/tab-info.png");

export default function RootLayout() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Tabs
        backBehavior="history"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#902B31",
          tabBarInactiveTintColor: "#535D70",
          tabBarActiveBackgroundColor: "#FFF0E9",
          tabBarStyle: styles.bar,
          tabBarItemStyle: styles.item,
          tabBarLabelStyle: styles.label,
          tabBarLabelPosition: "below-icon",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Início",
            tabBarIcon: ({ color }) => (
              <Image source={homeIcon} style={[styles.icon, { tintColor: color }]} accessible={false} />
            ),
          }}
        />
        <Tabs.Screen
          name="pokemon"
          options={{
            title: "Lista",
            popToTopOnBlur: true,
            tabBarIcon: () => <Image source={listIcon} style={styles.icon} accessible={false} />,
          }}
        />
        <Tabs.Screen
          name="sobre"
          options={{
            title: "Sobre",
            tabBarIcon: ({ color }) => (
              <Image source={aboutIcon} style={[styles.icon, { tintColor: color }]} accessible={false} />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFCF8" },
  bar: {
    backgroundColor: "#FFFCF8",
    borderTopColor: "#E5E1D9",
    paddingTop: 4,
    minHeight: 66,
  },
  item: { borderRadius: 12 },
  label: { fontSize: 12, fontWeight: "700" },
  icon: { width: 24, height: 24 },
});
