import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Result() {
  const router = useRouter();
  const { nama, aktif, setuju } = useLocalSearchParams<{
    nama?: string;
    aktif?: string;
    setuju?: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hasil Biodata</Text>

      <Text style={styles.text}>Nama: {nama}</Text>
      <Text style={styles.text}>
        Status: {aktif === "true" ? "Aktif" : "Tidak Aktif"}
      </Text>
      <Text style={styles.text}>
        Persetujuan: {setuju === "true" ? "Disetujui" : "Tidak Disetujui"}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/dashboard")}
      >
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#E8F0F7",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
