import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, StatusBar, SafeAreaView } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  NAVY: "#001529",
  GOLD: "#C5A059",
  WHITE: "#FFFFFF",
  BG: "#F8FAFC",
  BORDER: "#E2E8F0",
  TEXT_LIGHT: "#94A3B8",
};

export default function KhsScreen() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userNim, setUserNim] = useState("");

  useEffect(() => {
    const fetchKhs = async () => {
      const savedNim = await AsyncStorage.getItem("userNim");
      if (!savedNim) {
        router.replace("/login");
        return;
      }
      setUserNim(savedNim);

      // Path: khs/232505015
      const khsRef = ref(db, `khs/${savedNim}`);

      const unsubscribe = onValue(khsRef, (snap) => {
        const val = snap.val();
        
        if (val) {
          // KARENA STRUKTUR DATABASE KAMU: khs -> NIM -> "matakuliah 1" -> {nama, nilai, sks}
          // Kita ambil semua KEY (seperti "matakuliah 1") dan ambil isinya
          const cleanData = Object.keys(val).map((key) => {
            const item = val[key];
            return {
              nama: item.nama || "Mata Kuliah",
              nilai: item.nilai || "-",
              sks: item.sks || 0,
            };
          });
          setData(cleanData);
        } else {
          setData([]);
        }
        setLoading(false);
      }, (error) => {
        console.error("Firebase Error:", error);
        setLoading(false);
      });

      return () => unsubscribe();
    };

    fetchKhs();
  }, []);

  const totalSks = data.reduce((acc, curr) => acc + (Number(curr.sks) || 0), 0);

  if (loading) return (
    <View style={styles.center}><ActivityIndicator size="large" color={COLORS.GOLD} /></View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.NAVY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>KHS MAHASISWA</Text>
        <View style={styles.badgeSks}>
          <Text style={styles.badgeText}>{totalSks} SKS</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>NOMOR INDUK MAHASISWA</Text>
        <Text style={styles.nim}>{userNim}</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={styles.itemMain}>
              <Text style={styles.itemName}>{item.nama}</Text>
              <Text style={styles.itemSub}>{item.sks} SKS • REGULER</Text>
            </View>
            <View style={styles.gradeBox}>
              <Text style={styles.gradeText}>{item.nilai}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="document-text-outline" size={50} color={COLORS.BORDER} />
            <Text style={styles.emptyText}>Data nilai tidak ditemukan.</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 MASOEM UNIVERSITY DIGITAL RECORD</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    justifyContent: 'space-between',
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER
  },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 14, fontWeight: '900', color: COLORS.NAVY, letterSpacing: 1 },
  badgeSks: { backgroundColor: COLORS.NAVY, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  badgeText: { color: COLORS.GOLD, fontSize: 12, fontWeight: '800' },
  infoBox: { padding: 25, backgroundColor: COLORS.WHITE, marginBottom: 10 },
  label: { fontSize: 10, color: COLORS.TEXT_LIGHT, fontWeight: '800', letterSpacing: 0.5 },
  nim: { fontSize: 22, fontWeight: '900', color: COLORS.NAVY, marginTop: 4 },
  list: { padding: 15 },
  itemRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.WHITE, 
    padding: 18, 
    borderRadius: 16, 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  itemMain: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '800', color: COLORS.NAVY, textTransform: 'uppercase' },
  itemSub: { fontSize: 11, color: COLORS.TEXT_LIGHT, marginTop: 4, fontWeight: '600' },
  gradeBox: { 
    width: 48, 
    height: 48, 
    backgroundColor: COLORS.BG, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.BORDER
  },
  gradeText: { fontSize: 20, fontWeight: '900', color: COLORS.NAVY },
  footer: { padding: 20, alignItems: 'center' },
  footerText: { fontSize: 9, color: COLORS.TEXT_LIGHT, fontWeight: '700' },
  empty: { alignItems: 'center', marginTop: 100 },
  emptyText: { marginTop: 10, color: COLORS.TEXT_LIGHT, fontWeight: '600' }
});