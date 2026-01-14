import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, Alert, Dimensions, Image, SafeAreaView } from "react-native";
import { useEffect, useState, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import { useTheme } from "../app/context/ThemeContext";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// PALET WARNA: LIGHT GREY & CHAMPAGNE GOLD
const COLORS = {
  BG_PAGE: "#F2F4F7",      // Abu-abu sangat muda
  CARD_WHITE: "#FFFFFF",
  SOFT_GOLD: "#C5A059",    // Emas elegan (tidak terlalu kuning)
  LIGHT_GOLD: "#F3E5AB",
  TEXT_MAIN: "#2D3436",    // Abu-abu gelap untuk teks
  TEXT_SUB: "#636E72",     // Abu-abu sedang
  BORDER_GREY: "#DFE6ED"
};

export default function Dashboard() {
  const router = useRouter();
  const { theme } = useTheme();
  const [showSidebar, setShowSidebar] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const hasNotifiedTasks = useRef(false);
  const [counts, setCounts] = useState({ tugas: 0, pengumuman: 0, presensi: 0 });

  useEffect(() => {
    const fetchData = async () => {
      const savedNim = await AsyncStorage.getItem("userNim");
      if (!savedNim) { router.replace("/login"); return; }
      onValue(ref(db, `mahasiswa/${savedNim}`), (snap) => {
        setUserData(snap.val());
        setLoading(false);
      });
      onValue(ref(db, "announcements"), (snap) => {
        const val = snap.val();
        setCounts(prev => ({ ...prev, pengumuman: val ? Object.keys(val).length : 0 }));
      });
      onValue(ref(db, `tugas/${savedNim}`), (snap) => {
        const val = snap.val();
        const pending = val ? Object.values(val).filter((t: any) => t.status !== "selesai").length : 0;
        setCounts(prev => ({ ...prev, tugas: pending }));
        if (pending > 0 && !hasNotifiedTasks.current && userData?.nama) {
          Alert.alert("Masoem University", `Halo ${userData.nama}, ada ${pending} tugas.`);
          hasNotifiedTasks.current = true;
        }
      });
    };
    fetchData();
  }, [userData?.nama]);

  if (loading) return <View style={styles.loader}><ActivityIndicator size="large" color={COLORS.SOFT_GOLD} /></View>;

  return (
    <SafeAreaView style={styles.wrapper}>
      <Header onToggleSidebar={() => setShowSidebar(!showSidebar)} />
      
      <View style={styles.body}>
        {showSidebar && <Sidebar />}
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          
          {/* 1. HORIZONTAL USER PROFILE HEADER */}
          <View style={styles.profileHeader}>
            <TouchableOpacity onPress={() => router.push("/form")} style={styles.avatarWrapper}>
                {userData?.foto ? (
                    <Image source={{ uri: userData.foto }} style={styles.avatarImage} />
                ) : (
                    <View style={styles.avatarPlaceholder}>
                        <Ionicons name="person" size={40} color={COLORS.SOFT_GOLD} />
                    </View>
                )}
                <View style={styles.goldRing} />
            </TouchableOpacity>
            
            <View style={styles.headerInfo}>
                <Text style={styles.welcomeText}>Hello, Academician</Text>
                <Text style={styles.nameText} numberOfLines={1}>{userData?.nama || "User"}</Text>
                <View style={styles.nimChip}>
                    <Text style={styles.nimText}>{userData?.nim}</Text>
                </View>
            </View>
          </View>

          {/* 2. OVERLAPPING INFO CARDS (SIDE BY SIDE) */}
          <View style={styles.infoRow}>
            <View style={styles.smallInfoCard}>
                <Ionicons name="calendar-outline" size={18} color={COLORS.SOFT_GOLD} />
                <Text style={styles.infoValText}>{userData?.semester || "1"}</Text>
                <Text style={styles.infoLabelText}>Semester</Text>
            </View>
            <View style={[styles.smallInfoCard, {backgroundColor: COLORS.SOFT_GOLD}]}>
                <Ionicons name="ribbon" size={18} color={COLORS.CARD_WHITE} />
                <Text style={[styles.infoValText, {color: COLORS.CARD_WHITE}]}>ACTIVE</Text>
                <Text style={[styles.infoLabelText, {color: COLORS.LIGHT_GOLD}]}>Status</Text>
            </View>
          </View>

          {/* 3. STACKED LIST MENU (Bukan Grid) */}
          <Text style={styles.sectionTitle}>ACADEMIC SERVICES</Text>
          
          <TouchableOpacity style={styles.listMenuItem} onPress={() => router.push("/tugas")}>
            <View style={[styles.listIcon, {backgroundColor: '#EBEEF2'}]}>
                <Ionicons name="document-text" size={24} color={COLORS.SOFT_GOLD} />
            </View>
            <View style={styles.listContent}>
                <Text style={styles.listTitle}>Assignments</Text>
                <Text style={styles.listSub}>{counts.tugas} tasks need completion</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.BORDER_GREY} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.listMenuItem} onPress={() => router.push("/announcements")}>
            <View style={[styles.listIcon, {backgroundColor: '#EBEEF2'}]}>
                <Ionicons name="notifications" size={24} color={COLORS.SOFT_GOLD} />
            </View>
            <View style={styles.listContent}>
                <Text style={styles.listTitle}>Announcements</Text>
                <Text style={styles.listSub}>{counts.pengumuman} new updates</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.BORDER_GREY} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.listMenuItem} onPress={() => router.push("/khs")}>
            <View style={[styles.listIcon, {backgroundColor: '#EBEEF2'}]}>
                <Ionicons name="stats-chart" size={24} color={COLORS.SOFT_GOLD} />
            </View>
            <View style={styles.listContent}>
                <Text style={styles.listTitle}>Study Result (KHS)</Text>
                <Text style={styles.listSub}>Academic performance records</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.BORDER_GREY} />
          </TouchableOpacity>

          {/* 4. MAJOR INFO FOOTER */}
          <View style={styles.majorCard}>
            <Text style={styles.majorLabel}>DEPARTMENT</Text>
            <Text style={styles.majorValue}>{userData?.prodi || "Not Specified"}</Text>
            <View style={styles.majorDecoration} />
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: COLORS.BG_PAGE },
  body: { flex: 1, flexDirection: "row" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { flex: 1, padding: 24 },

  // Profile Header Layout
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  avatarWrapper: { width: 90, height: 90, justifyContent: 'center', alignItems: 'center' },
  avatarImage: { width: 75, height: 75, borderRadius: 20 },
  avatarPlaceholder: { width: 75, height: 75, borderRadius: 20, backgroundColor: COLORS.CARD_WHITE, justifyContent: 'center', alignItems: 'center' },
  goldRing: { position: 'absolute', width: 90, height: 90, borderRadius: 25, borderWidth: 1, borderColor: COLORS.SOFT_GOLD, transform: [{rotate: '15deg'}] },
  
  headerInfo: { marginLeft: 20, flex: 1 },
  welcomeText: { fontSize: 13, color: COLORS.TEXT_SUB, fontWeight: '500' },
  nameText: { fontSize: 22, fontWeight: 'bold', color: COLORS.TEXT_MAIN, marginVertical: 2 },
  nimChip: { backgroundColor: COLORS.BORDER_GREY, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  nimText: { fontSize: 12, fontWeight: 'bold', color: COLORS.TEXT_SUB },

  // Info Row Cards
  infoRow: { flexDirection: 'row', gap: 15, marginBottom: 35 },
  smallInfoCard: { flex: 1, backgroundColor: COLORS.CARD_WHITE, padding: 15, borderRadius: 20, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  infoValText: { fontSize: 18, fontWeight: '800', color: COLORS.TEXT_MAIN, marginTop: 8 },
  infoLabelText: { fontSize: 11, color: COLORS.TEXT_SUB, fontWeight: '600' },

  // List Menu Styles
  sectionTitle: { fontSize: 12, fontWeight: '800', color: COLORS.TEXT_SUB, letterSpacing: 1.5, marginBottom: 15 },
  listMenuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.CARD_WHITE, padding: 15, borderRadius: 20, marginBottom: 12, borderBottomWidth: 1, borderBottomColor: COLORS.BORDER_GREY },
  listIcon: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  listContent: { flex: 1, marginLeft: 15 },
  listTitle: { fontSize: 15, fontWeight: '700', color: COLORS.TEXT_MAIN },
  listSub: { fontSize: 12, color: COLORS.TEXT_SUB, marginTop: 2 },

  // Footer Major Card
  majorCard: { backgroundColor: COLORS.TEXT_MAIN, padding: 25, borderRadius: 24, marginTop: 10, overflow: 'hidden' },
  majorLabel: { color: COLORS.SOFT_GOLD, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  majorValue: { color: COLORS.CARD_WHITE, fontSize: 18, fontWeight: '700', marginTop: 5 },
  majorDecoration: { position: 'absolute', bottom: -20, right: -20, width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.SOFT_GOLD, opacity: 0.2 }
});