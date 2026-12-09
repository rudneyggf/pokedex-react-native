import { Link } from "expo-router";
import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import Header from "../../components/Header";

export default function About() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text accessibilityRole="header" style={styles.title}>Sobre a PokéAPI</Text>
          <Text style={styles.description}>
            A PokéAPI é uma API REST pública que fornece dados sobre Pokémon.
          </Text>
          <Link href="https://pokeapi.co/" style={styles.link}>
            Acessar o site da PokéAPI
          </Link>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>Como usamos a API</Text>
          <View style={styles.entry}>
            <Text style={styles.entryTitle}>Lista</Text>
            <Text style={styles.endpoint}>GET /api/v2/pokemon</Text>
            <Text style={styles.description}>
              A lista consulta os nomes e os links dos Pokémon em páginas de até
              30 itens. O app extrai o número de cada Pokémon a partir do link.
            </Text>
          </View>
          <View style={styles.entry}>
            <Text style={styles.entryTitle}>Detalhes</Text>
            <Text style={styles.endpoint}>{"GET /api/v2/pokemon/{id}"}</Text>
            <Text style={styles.description}>
              Ao selecionar um Pokémon, o app consulta pelo número para mostrar
              imagem, tipos, peso, altura, habilidades e atributos.
            </Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>Integrantes</Text>
          <Text style={styles.description}>Pedro Lucas</Text>
          <Text style={styles.description}>Rudney Gabriel</Text>
          <Text style={styles.description}>Thamires Kelly</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F5F0" },
  content: { padding: 20, alignItems: "center", gap: 14 },
  card: {
    width: "100%",
    maxWidth: 520,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E1D9",
    borderWidth: 1,
    borderRadius: 22,
    gap: 12,
  },
  title: { color: "#19243A", fontSize: 30, fontWeight: "900" },
  sectionTitle: { color: "#19243A", fontSize: 21, fontWeight: "800" },
  entry: { gap: 4 },
  entryTitle: { color: "#19243A", fontSize: 16, fontWeight: "700" },
  endpoint: { color: "#902B31", fontSize: 13, fontWeight: "700" },
  description: { color: "#444444", fontSize: 16, lineHeight: 24 },
  link: { color: "#902B31", fontSize: 16, fontWeight: "800", textDecorationLine: "underline", paddingVertical: 12 },
});
