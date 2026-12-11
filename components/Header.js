import { Image, StyleSheet, Text, View } from "react-native";

export default function Header({ title = "Pokédex", subtitle }) {
  return (
    <View style={styles.header}>
      <View style={styles.row}>
        <Image source={require("../assets/pokedex-logo.png")} style={styles.logo} accessible={false} />
        <View style={styles.labels}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#FFFCF8",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E1D9",
    alignItems: "center",
  },
  row: {
    width: "100%",
    maxWidth: 600,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    minHeight: 62,
    paddingVertical: 8,
  },
  logo: { width: 30, height: 30 },
  labels: { flex: 1 },
  title: { fontSize: 19, fontWeight: "900", color: "#19243A", letterSpacing: -0.4 },
  subtitle: { fontSize: 12, color: "#555E70", marginTop: 2 },
});
