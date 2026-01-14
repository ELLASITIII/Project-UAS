import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  Switch, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ScrollView, 
  ActivityIndicator,
  SafeAreaView 
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { db } from "../firebase";
import { ref, update, onValue } from "firebase/database";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  BG: "#F8FAFC",
  WHITE: "#FFFFFF",
  GOLD: "#C5A059",
  TEXT: "#2D3436",
  SUB: "#94A3B8",
  BORDER: "#E2E8F0",
  DARK: "#1E272E"
};

export default function FormBiodata() {
  const router = useRouter();
  const [nim, setNim] = useState("");
  const [loading, setLoading] = useState(false);
  const [nama, setNama] = useState("");
  const [prodi, setProdi] = useState("Informatika");
  const [semester, setSemester] = useState("1");
  const [alamat, setAlamat] = useState("");
  const [aktif, setAktif] = useState(true);

  useEffect(() => {
    const loadInitialData = async () => {
      const savedNim = await AsyncStorage.getItem("userNim");
      if (savedNim) {
        setNim(savedNim);
        onValue(ref(db, `mahasiswa/${savedNim}`), (snap) => {
          const val = snap.val();
          if (val) {
            setNama(val.nama || "");
            setProdi(val.prodi || "Informatika");
            setSemester(val.semester || "1");
            setAlamat(val.alamat || "");
            setAktif(val.statusAktif ?? true);
          }
        });
      }
    };
    loadInitialData();
  }, []);

  const handleUpdate = async () => {
    if (!nama.trim() || !alamat.trim()) {
      Alert.alert("Incomplete", "Please fill in your name and address.");
      return;
    }
    setLoading(true);
    try {
      await update(ref(db, `mahasiswa/${nim}`), {
        nama, prodi, semester, alamat,
        statusAktif: aktif,
        updatedAt: new Date().toISOString()
      });
      Alert.alert("Success", "Data synchronized successfully!", [
        { text: "Done", onPress: () => router.push("/dashboard") }
      ]);
    } catch (e) {
      Alert.alert("Error", "Network connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. MINIMALIST TOP BAR */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={COLORS.TEXT} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ACADEMIC FORM</Text>
        <View style={{ width: 45 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* 2. SUMMARY CARD (Status & Sem) */}
        <View style={styles.statusRow}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>SEM LEVEL</Text>
            <TextInput 
              style={styles.summaryInput}
              value={semester}
              onChangeText={setSemester}
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.summaryBox, { backgroundColor: aktif ? COLORS.DARK : '#FFF' }]}>
            <Text style={[styles.summaryLabel, { color: aktif ? COLORS.GOLD : COLORS.SUB }]}>
              {aktif ? 'ACTIVE' : 'INACTIVE'}
            </Text>
            <Switch 
              value={aktif} 
              onValueChange={setAktif} 
              trackColor={{ false: "#CBD5E1", true: COLORS.GOLD }}
              thumbColor={COLORS.WHITE}
            />
          </View>
        </View>

        {/* 3. MAIN FORM CARD */}
        <View style={styles.mainCard}>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>FULL IDENTITY NAME</Text>
            <View style={styles.inputBox}>
              <Ionicons name="person-outline" size={18} color={COLORS.GOLD} />
              <TextInput 
                style={styles.input}
                value={nama}
                onChangeText={setNama}
                placeholder="Enter full name"
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>MAJOR PROGRAM</Text>
            <View style={styles.pickerContainer}>
              <Picker 
                selectedValue={prodi} 
                onValueChange={setProdi} 
                style={styles.picker}
                dropdownIconColor={COLORS.GOLD}
              >
                <Picker.Item label="Informatika" value="Informatika" />
                <Picker.Item label="Sistem Informasi" value="Sistem Informasi" />
                <Picker.Item label="Teknik Sipil" value="Teknik Sipil" />
                <Picker.Item label="Manajemen" value="Manajemen" />
              </Picker>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>RESIDENTIAL ADDRESS</Text>
            <View style={[styles.inputBox, { alignItems: 'flex-start', paddingTop: 15 }]}>
              <TextInput 
                style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
                value={alamat}
                onChangeText={setAlamat}
                multiline
                placeholder="Complete address..."
              />
            </View>
          </View>

          {/* ACTION BUTTON */}
          <TouchableOpacity 
            style={[styles.saveBtn, loading && { opacity: 0.8 }]} 
            onPress={handleUpdate}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.WHITE} />
            ) : (
              <View style={styles.btnContent}>
                <Text style={styles.saveBtnText}>SYNC DATA NOW</Text>
                <Ionicons name="sync-outline" size={20} color={COLORS.WHITE} />
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelText}>Discard changes</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  
  // Header
  header: {
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    height: 70,
  },
  headerTitle: { fontSize: 13, fontWeight: "900", color: COLORS.TEXT, letterSpacing: 2 },
  backBtn: { width: 45, height: 45, borderRadius: 15, backgroundColor: COLORS.WHITE, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.BORDER },

  // Status Boxes
  statusRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginTop: 10 },
  summaryBox: { 
    flex: 1, 
    backgroundColor: COLORS.WHITE, 
    padding: 15, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.BORDER,
    alignItems: 'center',
    justifyContent: 'center'
  },
  summaryLabel: { fontSize: 9, fontWeight: '900', color: COLORS.SUB, marginBottom: 5, letterSpacing: 1 },
  summaryInput: { fontSize: 22, fontWeight: 'bold', color: COLORS.TEXT, padding: 0 },

  // Main Card
  mainCard: { 
    backgroundColor: COLORS.WHITE, 
    marginHorizontal: 20, 
    marginTop: 20, 
    padding: 25, 
    borderRadius: 30, 
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  fieldGroup: { marginBottom: 20 },
  fieldLabel: { fontSize: 10, fontWeight: "900", color: COLORS.SUB, marginBottom: 10, letterSpacing: 1 },
  inputBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.BG, 
    borderRadius: 18, 
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.BORDER
  },
  input: { flex: 1, paddingVertical: 12, fontSize: 14, color: COLORS.TEXT, fontWeight: '700', marginLeft: 10 },
  
  pickerContainer: { backgroundColor: COLORS.BG, borderRadius: 18, borderWidth: 1, borderColor: COLORS.BORDER, overflow: 'hidden' },
  picker: { height: 50, color: COLORS.TEXT },

  // Save Button
  saveBtn: { 
    backgroundColor: COLORS.GOLD, 
    paddingVertical: 18, 
    borderRadius: 20, 
    marginTop: 15,
    alignItems: 'center',
  },
  btnContent: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  saveBtnText: { color: COLORS.WHITE, fontWeight: "900", fontSize: 13, letterSpacing: 1.5 },
  cancelBtn: { marginTop: 25, alignItems: 'center' },
  cancelText: { color: COLORS.SUB, fontWeight: "700", fontSize: 12, textDecorationLine: 'underline' }
});