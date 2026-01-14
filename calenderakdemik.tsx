import { View, Text, StyleSheet } from "react-native";

export default function CalendarAkademik() {
  const events = [
    "Pengajuan KRS",
    "Perkuliahan Semester Ganjil",
    "UTS",
    "UAS",
  ];

  return (
    <View>
      <Text style={styles.month}>Desember 2025</Text>

      {events.map((event, index) => (
        <View key={index} style={styles.event}>
          <Text>{event}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  month: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  event: {
    backgroundColor: "#E8F0FF",
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
});
