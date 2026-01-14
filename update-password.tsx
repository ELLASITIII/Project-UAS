import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { auth } from "../firebase";
import { updatePassword } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function UpdatePassword() {
  const router = useRouter();
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    // 1. Validasi Input
    if (newPass.length < 6) {
      Alert.alert("Error", "Password minimal 6 karakter");
      return;
    }
    if (newPass !== confirmPass) {
      Alert.alert("Error", "Konfirmasi password tidak cocok");
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;

      if (user) {
        // 2. Proses update ke Firebase Auth
        await updatePassword(user, newPass);

        Alert.alert("Sukses", "Password berhasil diperbarui!", [
          { 
            text: "OK", 
            onPress: () => router.replace("/dashboard") 
          }
        ]);
      } else {
        Alert.alert("Error", "Sesi berakhir, silakan login kembali");
        router.replace("/login");
      }
    } catch (error: any) {
      console.error(error.code);
      // Jika error 'auth/requires-recent-login', user harus login ulang dulu
      if (error.code === "auth/requires-recent-login") {
        Alert.alert("Keamanan", "Silakan logout dan login kembali untuk mengubah password.");
      } else {
        Alert.alert("Gagal", "Terjadi kesalahan: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Update Password</Text>
      <Text style={styles.subtitle}>Demi keamanan, silakan buat password baru Anda.</Text>

      <TextInput
        placeholder="Password Baru"
        secureTextEntry
        style={styles.input}
        value={newPass}
        onChangeText={setNewPass}
      />

      <TextInput
        placeholder="Konfirmasi Password Baru"
        secureTextEntry
        style={styles.input}
        value={confirmPass}
        onChangeText={setConfirmPass}
      />

      <TouchableOpacity 
        style={[styles.button, loading && { opacity: 0.7 }]} 
        onPress={handleUpdate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.buttonText}>Simpan Password</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, justifyContent: "center", backgroundColor: "#F1F5F9" },
  title: { fontSize: 24, fontWeight: "bold", color: "#1F3C88", marginBottom: 10 },
  subtitle: { fontSize: 14, color: "#64748B", marginBottom: 25 },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  button: {
    backgroundColor: "#1F3C88",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },
  buttonText: { color: "#FFF", fontWeight: "bold", fontSize: 16 }
});