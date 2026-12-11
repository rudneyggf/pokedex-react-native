import { Image, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import Header from "../../components/Header";
import StarterCarousel from "../../components/StarterCarousel";

export default function Home() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.column}>
          <View style={styles.hero}>
            <View style={styles.orbitOuter} />
            <View style={styles.orbitInner} />
            <Image
              source={require("../../assets/pokedex-logo.png")}
              style={styles.logo}
              resizeMode="contain"
              accessible={false}
            />
            <Text style={styles.generation}>REGIÃO DE KANTO</Text>
            <Text accessibilityRole="header" style={styles.title}>Pokédex</Text>
            <Text style={styles.subtitle}>151 Pokémon da primeira geração</Text>
          </View>
          <StarterCarousel />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F5F0" },
  content: { alignItems: "center", paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  column: { width: "100%", maxWidth: 560 },
  hero: {
    overflow: "hidden",
    position: "relative",
    justifyContent: "flex-end",
    alignItems: "flex-start",
    minHeight: 268,
    padding: 24,
    paddingTop: 116,
    borderRadius: 24,
    backgroundColor: "#19243A",
  },
  orbitOuter: {
    position: "absolute", top: -113, right: -72, width: 320, height: 320,
    borderRadius: 160, borderWidth: 1, borderColor: "#48556E", backgroundColor: "#212F48",
  },
  orbitInner: {
    position: "absolute", top: -72, right: -31, width: 238, height: 238,
    borderRadius: 119, borderWidth: 1, borderColor: "#53617A",
  },
  logo: { position: "absolute", top: 23, right: 30, width: 110, height: 110, transform: [{ rotate: "-16deg" }] },
  generation: { color: "#FFAA9E", fontWeight: "800", fontSize: 11, letterSpacing: 2.4 },
  title: { color: "#FFFFFF", fontSize: 48, fontWeight: "900", letterSpacing: -2.5, marginTop: 6 },
  subtitle: { color: "#D5DEEC", fontSize: 15, lineHeight: 22, marginTop: 4 },
});
