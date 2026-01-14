import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ActivityIndicator, 
  ScrollView,
  Dimensions,
  SafeAreaView
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

const COLORS = {
  BG_PAGE: "#F2F4F7",
  WHITE: "#FFFFFF",
  SOFT_GOLD: "#C5A059",
  TEXT_MAIN: "#2D3436",
  TEXT_SUB: "#94A3B8",
  BORDER: "#DFE6ED",
  DARK_ACCENT: "#1E272E"
};

export default function Profile() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const savedNim = await AsyncStorage.getItem("userNim");
        if (savedNim) {
          onValue(ref(db, `mahasiswa/${savedNim}`), (snapshot) => {
            setUserData(snapshot.val());
            setLoading(false);
          });
        }
      } catch (error) { setLoading(false); }
    };
    fetchData();
  }, []);

  if (loading) return (
    <View style={styles.center}><ActivityIndicator size="large" color={COLORS.SOFT_GOLD} /></View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. BACKGROUND DECORATION (Split Screen Look) */}
      <View style={styles.topDecoration} />

      {/* 2. MINIMALIST FLOATING HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color={COLORS.WHITE} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STUDENT PROFILE</Text>
        <TouchableOpacity style={styles.settingsBtn} onPress={() => router.push("/form")}>
          <Ionicons name="cog-outline" size={22} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollBody}>
        
        {/* 3. ASYMMETRIC IDENTITY BLOCK */}
        <View style={styles.identitySection}>
          <View style={styles.imageBlock}>
            <Image
              source={userData?.foto ? { uri: userData.foto } : require("../assets/images/fotoku.jpg")}
              style={styles.avatar}
            />
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>ACTIVE</Text>
            </View>
          </View>
          
          <View style={styles.nameBlock}>
            <Text style={styles.nameLabel}>FULL NAME</Text>
            <Text style={styles.mainName}>{userData?.nama || "User"}</Text>
            <View style={styles.nimTag}>
               <Text style={styles.nimText}>#{userData?.nim || "0000"}</Text>
            </View>
          </View>
        </View>

        {/* 4. HORIZONTAL QUICK STATS BAR */}
        <View style={styles.quickStats}>
          <View style={styles.quickStatItem}>
            <Ionicons name="ribbon-outline" size={18} color={COLORS.SOFT_GOLD} />
            <Text style={styles.quickStatVal}>GPA 3.8</Text>
          </View>
          <View style={styles.statLine} />
          <View style={styles.quickStatItem}>
            <Ionicons name="calendar-outline" size={18} color={COLORS.SOFT_GOLD} />
            <Text style={styles.quickStatVal}>SEM {userData?.semester || "-"}</Text>
          </View>
        </View>

        {/* 5. INFORMATION GRID (2 Columns) */}
        <View style={styles.infoGrid}>
          <View style={styles.gridCard}>
             <Ionicons name="business-outline" size={24} color={COLORS.SOFT_GOLD} />
             <Text style={styles.gridLabel}>DEPARTMENT</Text>
             <Text style={styles.gridValue}>{userData?.prodi || "N/A"}</Text>
          </View>
          
          <View style={styles.gridCard}>
             <Ionicons name="mail-unread-outline" size={24} color={COLORS.SOFT_GOLD} />
             <Text style={styles.gridLabel}>INSTITUTION EMAIL</Text>
             <Text style={styles.gridValue} numberOfLines={1}>{userData?.email || "-"}</Text>
          </View>
        </View>

        {/* 6. FULL WIDTH ADDRESS BLOCK */}
        <View style={styles.addressCard}>
           <View style={styles.addressHeader}>
              <Ionicons name="map-outline" size={20} color={COLORS.SOFT_GOLD} />
              <Text style={styles.addressTitle}>RESIDENTIAL ADDRESS</Text>
           </View>
           <Text style={styles.addressValue}>{userData?.alamat || "No address provided yet."}</Text>
        </View>

        {/* 7. FLOATING ACTION BUTTON */}
        <TouchableOpacity 
          style={styles.mainActionBtn}
          onPress={() => router.push("/update-profile")}
        >
          <Text style={styles.actionBtnText}>UPDATE BIODATA</Text>
          <View style={styles.btnIconCircle}>
            <Ionicons name="pencil" size={16} color={COLORS.SOFT_GOLD} />
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG_PAGE },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  // Layout Decoration
  topDecoration: {
    position: 'absolute',
    top: 0,
    width: width,
    height: height * 0.35,
    backgroundColor: COLORS.DARK_ACCENT,
    borderBottomRightRadius: 80,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  headerTitle: { color: COLORS.WHITE, fontWeight: '900', fontSize: 12, letterSpacing: 2 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  settingsBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-end' },

  scrollBody: { flex: 1, paddingHorizontal: 20 },

  // Identity Section (Asymmetric)
  identitySection: {
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'flex-end',
    marginBottom: 40,
  },
  imageBlock: {
    width: 130,
    height: 160,
    backgroundColor: COLORS.WHITE,
    borderRadius: 25,
    padding: 10,
    elevation: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  avatar: { width: '100%', height: '100%', borderRadius: 20 },
  statusBadge: {
    position: 'absolute',
    bottom: -10,
    right: -10,
    backgroundColor: COLORS.SOFT_GOLD,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
  },
  statusText: { color: COLORS.WHITE, fontSize: 9, fontWeight: '900' },

  nameBlock: { flex: 1, marginLeft: 20, paddingBottom: 10 },
  nameLabel: { fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: '800', letterSpacing: 1 },
  mainName: { fontSize: 24, fontWeight: 'bold', color: COLORS.WHITE, marginTop: 5 },
  nimTag: { 
    backgroundColor: 'rgba(197, 160, 89, 0.2)', 
    alignSelf: 'flex-start', 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 8, 
    marginTop: 10,
    borderWidth: 1,
    borderColor: COLORS.SOFT_GOLD
  },
  nimText: { color: COLORS.SOFT_GOLD, fontSize: 12, fontWeight: 'bold' },

  // Quick Stats
  quickStats: {
    flexDirection: 'row',
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    elevation: 2,
  },
  quickStatItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  quickStatVal: { fontWeight: '800', color: COLORS.TEXT_MAIN, fontSize: 13 },
  statLine: { width: 1, height: 20, backgroundColor: COLORS.BORDER },

  // Grid Section
  infoGrid: { flexDirection: 'row', gap: 15, marginBottom: 15 },
  gridCard: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    padding: 20,
    borderRadius: 25,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.SOFT_GOLD,
  },
  gridLabel: { fontSize: 9, fontWeight: '800', color: COLORS.TEXT_SUB, marginTop: 10, letterSpacing: 0.5 },
  gridValue: { fontSize: 13, fontWeight: '700', color: COLORS.TEXT_MAIN, marginTop: 3 },

  // Address Block
  addressCard: {
    backgroundColor: COLORS.WHITE,
    padding: 20,
    borderRadius: 25,
    marginBottom: 30,
  },
  addressHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  addressTitle: { fontSize: 10, fontWeight: '900', color: COLORS.TEXT_SUB, letterSpacing: 1 },
  addressValue: { fontSize: 14, color: COLORS.TEXT_MAIN, lineHeight: 22, fontWeight: '500' },

  // Action Button
  mainActionBtn: {
    backgroundColor: COLORS.DARK_ACCENT,
    height: 65,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    marginBottom: 20,
  },
  actionBtnText: { color: COLORS.WHITE, fontWeight: '900', letterSpacing: 1 },
  btnIconCircle: { width: 35, height: 35, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 17.5, justifyContent: 'center', alignItems: 'center' }
});