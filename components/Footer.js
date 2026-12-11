import { StyleSheet, View } from "react-native";

export default function Footer({ children, style }) {
  return (
    <View style={styles.footer}>
      <View style={[styles.row, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: "#FFFCF8", borderTopWidth: 1, borderTopColor: "#E5E1D9", alignItems: "center" },
  row: { width: "100%", maxWidth: 600, paddingVertical: 10, paddingHorizontal: 14 },
});
