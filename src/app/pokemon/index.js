import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { GEN1_TOTAL, PAGE_SIZE, listarPokemon } from "../../../api/services";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import PokemonCard from "../../../components/PokemonCard";

export default function List() {
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);

  const temPrev = offset > 0;
  const temNext = offset + PAGE_SIZE < GEN1_TOTAL;

  useEffect(() => {
    const controller = new AbortController();

    listarPokemon({ offset, signal: controller.signal })
      .then(setPokemons)
      .catch((erro) => {
        if (!controller.signal.aborted) {
          console.error("Falha ao buscar Pokémon da 1ª geração:", erro);
          setPokemons([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [offset]);

  function mudarPagina(novoOffset) {
    setLoading(true);
    setOffset(novoOffset);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Header title="Pokémon" subtitle="Primeira geração" />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#AC2E36" />
          <Text style={styles.loadingText}>Buscando dados na Pokédex...</Text>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              onPress={() => router.push({ pathname: "/pokemon/[id]", params: { id: item.numero } })}
            />
          )}
          keyExtractor={(item) => String(item.numero)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Footer style={styles.pagination}>
        <TouchableOpacity
          style={[styles.button, (!temPrev || loading) && styles.buttonDisabled]}
          onPress={() => mudarPagina(Math.max(0, offset - PAGE_SIZE))}
          disabled={!temPrev || loading}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>◀ Anterior</Text>
        </TouchableOpacity>

        <View style={styles.counterScreen}>
          <Text style={styles.pageInfo}>
            {offset + 1}–{Math.min(offset + PAGE_SIZE, GEN1_TOTAL)} / {GEN1_TOTAL}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, (!temNext || loading) && styles.buttonDisabled]}
          onPress={() => mudarPagina(offset + PAGE_SIZE)}
          disabled={!temNext || loading}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Próximo ▶</Text>
        </TouchableOpacity>
      </Footer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F0",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#535D70",
  },
  listContent: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    paddingTop: 12,
    paddingBottom: 16,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  button: {
    backgroundColor: "#19243A",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    minHeight: 44,
    justifyContent: "center",
  },
  buttonDisabled: {
    backgroundColor: "#6B7280",
    opacity: 0.5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  counterScreen: {
    backgroundColor: "#F3F0EA",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  pageInfo: {
    fontSize: 13,
    fontWeight: "700",
    color: "#19243A",
    fontVariant: ["tabular-nums"],
  },
});