import { StyleSheet, Text, Image, TouchableOpacity, View } from "react-native";

export default function PokemonCard({ pokemon, onPress }) {
  if (!pokemon) {
    return null;
  }

  const numeroFormatado = `#${String(pokemon.numero).padStart(3, "0")}`;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{numeroFormatado}</Text>
      </View>

      <View style={styles.spriteContainer}>
        {pokemon.sprite ? (
          <Image source={{ uri: pokemon.sprite }} style={styles.sprite} />
        ) : null}
      </View>

      <Text style={styles.nameText}>{pokemon.nome}</Text>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 14,
    marginVertical: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E1D9",
    gap: 12,
  },
  numberBadge: {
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
  spriteContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#F7EEE7",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#EFE2D7",
  },
  sprite: {
    width: 60,
    height: 60,
  },
  nameText: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    color: "#19243A",
    textTransform: "capitalize", 
  }
});