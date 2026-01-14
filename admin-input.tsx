import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, SafeAreaView, ActivityIndicator, StatusBar } from "react-native";
import { useState } from "react";
import { db } from "../firebase";
import { ref, push, set } from "firebase/database";
import { useRouter } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

// Admin Palette: Command Center Style
const COLORS = {
  COMMAND_NAVY: "#0F172A",
  ACTION_GOLD: "#EAB308",
  CLEAN_WHITE: "#FFFFFF",
  MIST_BG: "#F1F5F9",
  BORDER_SOFT: "#CBD5E1",
  LABEL_TEXT: "#475569"
};

export default function AdminInputData() {
  const router = useRouter();
  const [nim, setNim] = useState("");
  const [kategori, setKategori] = useState("tugas");
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [loading, setLoading] = useState(false);

  const handleKirim = async () => {
    if ((!nim && kategori !== "announcements") || !judul || !isi) {
      Alert.alert("Input Required", "Please complete all mandatory fields before broadcasting.");
      return;
    }

    setLoading(true);
    try {
      let dbPath = "";
      let payload: any = {
        title: judul,
        body: isi,
        isRead: false,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
        createdAt: new Date().toISOString(),
      };

      if (kategori === "announcements") {
        dbPath = "announcements";
      } else if (kategori === "tugas") {
        dbPath = `tugas/${nim}`;
        payload.status = "baru";
      } else {
        dbPath = `pesan/${nim}`;
        payload.kategori = kategori;
      }

      const newRef = push(ref(db, dbPath));
      await set(newRef, { id: newRef.key, ...payload });

      Alert.alert("Success 🛡️", `Broadcast published successfully to ${kategori}.`);
      setJudul("");
      setIsi("");
      if (kategori !== "announcements") setNim("");
    } catch (error) {
      Alert.alert("System Error", "Database synchronization failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* 1. ADMIN HEADER - COMMANDER STYLE */}
      <View style={styles.topSection}>
        <View style={styles.navRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.glassBtn}>
            <Ionicons name="close" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.navBrand}>CAMPUS ADMIN</Text>
          <View style={styles.statusDot} />
        </View>
        
        <View style={styles.heroText}>
          <Text style={styles.heroTitle}>Broadcasting</Text>
          <Text style={styles.heroSub}>Publish official information to students</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.formScroll}>
        <View style={styles.cardForm}>
          
          {/* SELECTION BOX */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>CHOOSE CHANNEL</Text>
            <View style={styles.pickerBox}>
              <Ionicons name="megaphone" size={18} color={COLORS.COMMAND_NAVY} style={styles.fieldIcon} />
              <Picker 
                selectedValue={kategori} 
                onValueChange={(v) => setKategori(v)}
                style={styles.pickerNative}
              >
                <Picker.Item label="Global Announcement" value="announcements" />
                <Picker.Item label="Student Assignment" value="tugas" />
                <Picker.Item label="Lecturer Message" value="dosen" />
                <Picker.Item label="Academic Office" value="akademik" />
              </Picker>
            </View>
          </View>

          {/* TARGET NIM */}
          {kategori !== "announcements" && (
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>STUDENT ID (NIM)</Text>
              <View style={styles.inputBox}>
                <Ionicons name="person-circle-outline" size={20} color={COLORS.COMMAND_NAVY} style={styles.fieldIcon} />
                <TextInput 
                  style={styles.textInput} 
                  placeholder="Insert student NIM..." 
                  value={nim} 
                  onChangeText={setNim} 
                  keyboardType="numeric" 
                />
              </View>
            </View>
          )}

          <View style={styles.separator} />

          {/* CONTENT AREA */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>SUBJECT TITLE</Text>
            <View style={styles.inputBox}>
              <TextInput 
                style={styles.textInput} 
                placeholder="Brief title of information" 
                value={judul} 
                onChangeText={setJudul} 
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>MESSAGE BODY</Text>
            <View style={[styles.inputBox, styles.areaBox]}>
              <TextInput 
                style={styles.areaInput} 
                placeholder="Compose full message here..." 
                value={isi} 
                onChangeText={setIsi} 
                multiline 
                numberOfLines={8}
              />
            </View>
          </View>

          {/* ACTION BUTTON */}
          <TouchableOpacity 
            style={[styles.btnAction, loading && { opacity: 0.8 }]} 
            onPress={handleKirim} 
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.CLEAN_WHITE} />
            ) : (
              <>
                <Text style={styles.btnActionText}>EXECUTE BROADCAST</Text>
                <Ionicons name="pulse" size={18} color={COLORS.CLEAN_WHITE} />
              </>
            )}
          </TouchableOpacity>

        </View>
        <Text style={styles.disclaimer}>*This action will be logged in the system audit trail.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.MIST_BG },
  
  // Header Section
  topSection: {
    backgroundColor: COLORS.COMMAND_NAVY,
    paddingTop: 50,
    paddingBottom: 60,
    paddingHorizontal: 25,
  },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  glassBtn: { width: 42, height: 42, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  navBrand: { color: COLORS.CLEAN_WHITE, fontSize: 10, fontWeight: '900', letterSpacing: 2 },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#22C55E' },
  
  heroText: { marginTop: 30 },
  heroTitle: { fontSize: 32, fontWeight: '800', color: COLORS.CLEAN_WHITE },
  heroSub: { fontSize: 13, color: COLORS.BORDER_SOFT, marginTop: 4 },

  // Form Content
  formScroll: { flex: 1, marginTop: -35 },
  cardForm: { 
    backgroundColor: COLORS.CLEAN_WHITE, 
    marginHorizontal: 20, 
    borderRadius: 24, 
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10
  },
  fieldGroup: { marginBottom: 20 },
  fieldLabel: { fontSize: 10, fontWeight: '800', color: COLORS.LABEL_TEXT, marginBottom: 8, letterSpacing: 0.5 },
  
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.MIST_BG,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  fieldIcon: { marginRight: 12 },
  textInput: { flex: 1, paddingVertical: 14, fontSize: 15, fontWeight: '600', color: COLORS.COMMAND_NAVY },
  
  pickerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.MIST_BG,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    paddingLeft: 16
  },
  pickerNative: { flex: 1, color: COLORS.COMMAND_NAVY },

  separator: { height: 1, backgroundColor: COLORS.MIST_BG, marginVertical: 10, marginBottom: 25 },

  areaBox: { alignItems: 'flex-start', paddingTop: 12 },
  areaInput: { flex: 1, height: 140, textAlignVertical: 'top', fontSize: 15, fontWeight: '500' },

  btnAction: {
    backgroundColor: COLORS.COMMAND_NAVY,
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 10
  },
  btnActionText: { color: COLORS.CLEAN_WHITE, fontWeight: '900', fontSize: 14, letterSpacing: 1 },
  disclaimer: { textAlign: 'center', color: COLORS.LABEL_TEXT, fontSize: 10, marginTop: 25, fontStyle: 'italic', paddingBottom: 40 }
});