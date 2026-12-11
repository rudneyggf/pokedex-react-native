import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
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
import { buscarDetalhes } from "../../../api/services";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";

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

export default function DetailsRoute() {
  const { id } = useLocalSearchParams();
  return <Details key={id} id={id} />;
}

function Details({ id }) {
  const idValido = typeof id === "string" && /^[1-9]\d*$/.test(id);

  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(idValido);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    if (!idValido) return;

    const controller = new AbortController();

    buscarDetalhes(id, controller.signal)
      .then(setDados)
      .catch(() => {
        if (!controller.signal.aborted) setErro(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id, idValido]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Header title="Detalhes do Pokémon" />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#AC2E36" />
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
          onPress={() => router.dismissTo("/pokemon")}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>◀ Voltar</Text>
        </TouchableOpacity>
      </Footer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5F0" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  loadingText: { fontSize: 15, fontWeight: "600", color: "#535D70" },
  content: { width: "100%", maxWidth: 600, alignSelf: "center", paddingTop: 12, paddingBottom: 16 },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 14,
    marginVertical: 6,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E1D9",
    gap: 10,
  },
  hero: { alignItems: "center" },

  numberBadge: {
    alignSelf: "flex-end",
    backgroundColor: "#F3F0EA",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E1D9",
  },
  numberText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#535D70",
    fontVariant: ["tabular-nums"],
  },
  imagemContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#F7EEE7",
    borderWidth: 1.5,
    borderColor: "#EFE2D7",
    justifyContent: "center",
    alignItems: "center",
  },
  imagem: { width: 170, height: 170 },
  nome: {
    fontSize: 26,
    fontWeight: "800",
    color: "#19243A",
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
    color: "#677183",
  },
  medidaValor: {
    fontSize: 18,
    fontWeight: "800",
    color: "#19243A",
    fontVariant: ["tabular-nums"],
  },

  secaoTitulo: {
    fontSize: 16,
    fontWeight: "800",
    color: "#AC2E36",
  },
  chip: {
    backgroundColor: "#F3F0EA",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E1D9",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#535D70",
    textTransform: "capitalize",
  },

  statRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  statLabel: { width: 56, fontSize: 12, fontWeight: "800", color: "#535D70" },
  statValor: {
    width: 32,
    fontSize: 13,
    fontWeight: "700",
    color: "#19243A",
    fontVariant: ["tabular-nums"],
  },
  barraFundo: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },
  barra: { height: "100%", borderRadius: 5, backgroundColor: "#19243A" },

  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 12 },
  button: {
    backgroundColor: "#19243A",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    minHeight: 44,
    justifyContent: "center",
  },
  buttonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13 },
});