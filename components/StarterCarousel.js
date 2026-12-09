import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";

const starters = [
  { id: 1, name: "Bulbasaur", image: require("../assets/starters/bulbasaur.png"), color: "#E0EFE2" },
  { id: 4, name: "Charmander", image: require("../assets/starters/charmander.png"), color: "#FCE8D9" },
  { id: 7, name: "Squirtle", image: require("../assets/starters/squirtle.png"), color: "#E1EDF8" },
];

const gap = 12;

export default function StarterCarousel() {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width - 40, 560);
  const cardWidth = Math.min(Math.round(contentWidth * 0.84), 320);
  const interval = cardWidth + gap;
  const carousel = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function goTo(index) {
    carousel.current?.scrollTo({ x: index * interval, animated: true });
  }

  return (
    <View style={styles.section}>
      <View style={styles.headingRow}>
        <Text accessibilityRole="header" style={styles.heading}>Parceiros iniciais</Text>
        <View style={styles.controls}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Pokémon anterior"
            disabled={activeIndex === 0}
            onPress={() => goTo(activeIndex - 1)}
            style={[styles.arrowButton, activeIndex === 0 && styles.disabled]}
          >
            <Text style={styles.arrow}>‹</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Próximo Pokémon"
            disabled={activeIndex === starters.length - 1}
            onPress={() => goTo(activeIndex + 1)}
            style={[styles.arrowButton, activeIndex === starters.length - 1 && styles.disabled]}
          >
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>
      </View>
      <ScrollView
        ref={carousel}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={interval}
        decelerationRate="fast"
        scrollEventThrottle={32}
        contentContainerStyle={{ gap, paddingRight: contentWidth - cardWidth }}
        onScroll={({ nativeEvent }) => {
          setActiveIndex(Math.min(starters.length - 1, Math.max(0, Math.round(nativeEvent.contentOffset.x / interval))));
        }}
      >
        {starters.map(({ id, name, image, color }) => (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={`Ver detalhes de ${name}`}
            onPress={() => router.push({ pathname: "/pokemon/[id]", params: { id } })}
            style={({ pressed }) => [
              styles.card, { width: cardWidth, backgroundColor: color }, pressed && styles.pressed,
            ]}
          >
            <View style={styles.cardText}>
              <Text style={styles.number}>#{String(id).padStart(3, "0")}</Text>
              <Text style={styles.name}>{name}</Text>
            </View>
            <Image source={image} style={styles.artwork} resizeMode="contain" accessible={false} />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 20, gap: 10 },
  headingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  heading: { flex: 1, color: "#19243A", fontSize: 21, fontWeight: "900", letterSpacing: -0.5 },
  controls: { flexDirection: "row", gap: 6 },
  arrowButton: {
    width: 40, height: 44, alignItems: "center", justifyContent: "center",
    backgroundColor: "#FFFCF8", borderWidth: 1, borderColor: "#E5E1D9", borderRadius: 12,
  },
  disabled: { opacity: 0.45 },
  arrow: { color: "#19243A", fontSize: 26, lineHeight: 30 },
  card: {
    minHeight: 142, paddingVertical: 10, paddingLeft: 16, paddingRight: 8,
    borderRadius: 18, flexDirection: "row", alignItems: "center",
    justifyContent: "space-between", gap: 4,
  },
  cardText: { flex: 1, gap: 4 },
  number: { color: "#414D5C", fontSize: 13, fontWeight: "700" },
  name: { color: "#19243A", fontSize: 18, fontWeight: "900" },
  artwork: { width: "43%", height: 114 },
  pressed: { opacity: 0.75 },
});
