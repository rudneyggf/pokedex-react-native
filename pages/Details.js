// pages/Details.js
import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import Header from "../components/Header";
import Footer from "../components/Footer";

const TYPE_COLORS = {
  normal: "#A8A77A", fire: "#EE8130", water: "#6390F0", electric: "#F7D02C",
  grass: "#7AC74C", ice: "#96D9D6", fighting: "#C22E28", poison: "#A33EA1",
  ground: "#E2BF65", flying: "#A98FF3", psychic: "#F95587", bug: "#A6B91A",
  rock: "#B6A136", ghost: "#735797", dragon: "#6F35FC", dark: "#705746",
  steel: "#B7B7CE", fairy: "#D685AD",
};

const STAT_LABELS = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SP.ATK",
  "special-defense": "SP.DEF",
  speed: "SPD",
};

const MAX_STAT = 255;

async function buscarDetalhes(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) throw new Error("Falha ao buscar Pokémon");
  const d = await res.json();

  return {
    numero: d.id,
    nome: d.name,
    imagem:
      d.sprites.other["official-artwork"].front_default ||
      d.sprites.front_default,
    tipos: d.types.map((t) => t.type.name),
    altura: d.height / 10,
    peso: d.weight / 10,
    habilidades: d.abilities.map((a) => a.ability.name.replace("-", " ")),
    stats: d.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
  };
}

export default function Details({ route, navigation }) {
  const { pokemon } = route.params;
  const id = pokemon.numero ?? pokemon.id;

  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let ativo = true;
    setLoading(true);
    setErro(false);

    buscarDetalhes(id)
      .then((d) => ativo && setDados(d))
      .catch(() => ativo && setErro(true))
      .finally(() => ativo && setLoading(false));

    return () => {
      ativo = false;
    };
  }, [id]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#B80724" barStyle="light-content" />
      <Header />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#DC0A2D" />
          <Text style={styles.loadingText}>Buscando dados na Pokédex...</Text>
        </View>
      ) : erro || !dados ? (
        <View style={styles.center}>
          <Text style={styles.loadingText}>Não foi possível carregar o Pokémon.</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Card principal */}
          <View style={[styles.card, styles.hero]}>
            <View style={styles.numberBadge}>
              <Text style={styles.numberText}>
                {String(dados.numero).padStart(3, "0")}
              </Text>
            </View>

            <View style={styles.imagemContainer}>
              <Image
                source={{ uri: dados.imagem }}
                style={styles.imagem}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.nome}>{dados.nome}</Text>

            <View style={styles.row}>
              {dados.tipos.map((tipo) => (
                <View
                  key={tipo}
                  style={[styles.badge, { backgroundColor: TYPE_COLORS[tipo] || "#777" }]}
                >
                  <Text style={styles.badgeText}>{tipo}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Medidas */}
          <View style={styles.medidas}>
            <View style={[styles.card, styles.medidaCard]}>
              <Text style={styles.medidaLabel}>PESO</Text>
              <Text style={styles.medidaValor}>{dados.peso} kg</Text>
            </View>
            <View style={[styles.card, styles.medidaCard, { marginRight: 14 }]}>
              <Text style={styles.medidaLabel}>ALTURA</Text>
              <Text style={styles.medidaValor}>{dados.altura} m</Text>
            </View>
          </View>

          {/* Habilidades */}
          <View style={styles.card}>
            <Text style={styles.secaoTitulo}>Habilidades</Text>
            <View style={styles.rowStart}>
              {dados.habilidades.map((h) => (
                <View key={h} style={styles.chip}>
                  <Text style={styles.chipText}>{h}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Status */}
          <View style={styles.card}>
            <Text style={styles.secaoTitulo}>Status base</Text>
            {dados.stats.map((s) => (
              <View key={s.nome} style={styles.statRow}>
                <Text style={styles.statLabel}>{STAT_LABELS[s.nome] || s.nome}</Text>
                <Text style={styles.statValor}>{String(s.valor).padStart(3, "0")}</Text>
                <View style={styles.barraFundo}>
                  <View
                    style={[styles.barra, { width: `${(s.valor / MAX_STAT) * 100}%` }]}
                  />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      )}

      <Footer style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>◀ Voltar</Text>
        </TouchableOpacity>
      </Footer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F4F7" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  loadingText: { fontSize: 15, fontWeight: "600", color: "#555555" },
  content: { paddingVertical: 8, paddingBottom: 16 },

  // mesmo estilo do card da lista
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 14,
    marginVertical: 6,
    padding: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    borderLeftWidth: 6,
    borderLeftColor: "#DC0A2D",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    gap: 10,
  },
  hero: { alignItems: "center" },

  numberBadge: {
    alignSelf: "flex-end",
    backgroundColor: "#F0F2F5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D0D5DD",
  },
  numberText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#555555",
    fontVariant: ["tabular-nums"],
  },
  imagemContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#F8F9FA",
    borderWidth: 1.5,
    borderColor: "#EFEFEF",
    justifyContent: "center",
    alignItems: "center",
  },
  imagem: { width: 170, height: 170 },
  nome: {
    fontSize: 26,
    fontWeight: "800",
    color: "#222222",
    textTransform: "capitalize",
  },

  row: { flexDirection: "row", justifyContent: "center", gap: 8 },
  rowStart: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  badge: { paddingVertical: 4, paddingHorizontal: 16, borderRadius: 12 },
  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
    textTransform: "capitalize",
  },

  // peso e altura
  medidas: {
    flexDirection: "row",
  },
  medidaCard: {
    flex: 1,
    alignItems: "center",
    gap: 2,
    marginHorizontal: 0,
    marginLeft: 14,
    marginRight: 0,
  },
  medidaLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9CA3AF",
  },
  medidaValor: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222222",
    fontVariant: ["tabular-nums"],
  },

  secaoTitulo: {
    fontSize: 16,
    fontWeight: "800",
    color: "#DC0A2D",
  },
  chip: {
    backgroundColor: "#F0F2F5",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D0D5DD",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#555555",
    textTransform: "capitalize",
  },

  statRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  statLabel: { width: 56, fontSize: 12, fontWeight: "800", color: "#555555" },
  statValor: {
    width: 32,
    fontSize: 13,
    fontWeight: "700",
    color: "#222222",
    fontVariant: ["tabular-nums"],
  },
  barraFundo: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },
  barra: { height: "100%", borderRadius: 5, backgroundColor: "#2A75BB" },

  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
  button: {
    backgroundColor: "#2A75BB",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    elevation: 2,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13 },
});