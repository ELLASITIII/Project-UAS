import { View, Text, StyleSheet } from "react-native";

export default function Card({ title, children, small = false }: any) {
  return (
    <View style={[styles.card, small && styles.small]}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    elevation: 2,
  },
  small: {
    flex: 1,
    marginHorizontal: 4,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 10,
  },
});
